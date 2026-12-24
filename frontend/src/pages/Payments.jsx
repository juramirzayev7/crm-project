import { useEffect, useState } from "react";
import {
  LuDownload,
  LuPencil,
  LuPlus,
  LuTrash2,
  LuWallet,
} from "react-icons/lu";
import ConfirmDeleteModal from "../components/common/ConfirmDeleteModal";
import DataTable from "../components/common/DataTable";
import ErrorNotice from "../components/common/ErrorNotice";
import FilterTabs from "../components/common/FilterTabs";
import FormField from "../components/common/FormField";
import Modal from "../components/common/Modal";
import PageHeader from "../components/common/PageHeader";
import SearchInput from "../components/common/SearchInput";
import Select from "../components/common/Select";
import useDebounce from "../hooks/useDebounce";
import useList from "../hooks/useList";
import { getErrorMessage } from "../services/api";
import * as groupService from "../services/groupService";
import * as paymentService from "../services/paymentService";
import * as studentService from "../services/studentService";
import { downloadCsv, todayStamp } from "../utils/exportCsv";
import { formatShortDate, formatSum } from "../utils/format";
import {
  PAYMENT_TABS,
  countByPaymentTab,
  isDebtor,
  matchesPaymentTab,
} from "../utils/paymentStatus";

const emptyForm = {
  student_id: "",
  group_id: "",
  amount: "",
  payment_type: "Naqd",
  note: "",
  date: "",
};
const PAYMENT_TYPES = ["Naqd", "Karta", "O'tkazma", "Click", "Payme"];

export default function Payments() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);
  const [studentFilter, setStudentFilter] = useState("all");
  const [groupFilter, setGroupFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [paymentTab, setPaymentTab] = useState("all");

  const { rows, loading, error, reload } = useList(paymentService, {
    search: debouncedSearch,
    student_id: studentFilter,
    group_id: groupFilter,
    payment_type: typeFilter,
  });

  const [students, setStudents] = useState([]);
  const [groups, setGroups] = useState([]);
  const [actionError, setActionError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    studentService
      .getAll()
      .then(setStudents)
      .catch(() => setStudents([]));
    groupService
      .getAll()
      .then(setGroups)
      .catch(() => setGroups([]));
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setFormError("");
    setModalOpen(true);
  };

  const openEdit = (row) => {
    setEditing(row);
    setForm({
      student_id: row.student_id ?? "",
      group_id: row.group_id ?? "",
      amount: row.amount ?? "",
      payment_type: row.payment_type ?? "Naqd",
      note: row.note ?? "",
      date: row.date ?? "",
    });
    setFormError("");
    setModalOpen(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.student_id || !form.group_id || !form.amount || !form.date) {
      setFormError(
        "Majburiy maydonlarni to'ldiring: student_id, group_id, amount, date.",
      );
      return;
    }

    const payload = {
      student_id: Number(form.student_id),
      group_id: Number(form.group_id),
      amount: Number(form.amount),
      payment_type: form.payment_type.trim(),
      note: form.note.trim(),
      date: form.date,
    };

    setSaving(true);
    setFormError("");

    try {
      if (editing) await paymentService.update(editing.id, payload);
      else await paymentService.create(payload);

      setModalOpen(false);
      await reload();
    } catch (err) {
      setFormError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    setActionError("");

    try {
      await paymentService.remove(deleteTarget.id);
      setDeleteTarget(null);
      await reload();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const tabRows = rows.filter((row) =>
    matchesPaymentTab(row.student, paymentTab),
  );

  const tabs = PAYMENT_TABS.map((tab) => ({
    ...tab,
    count: countByPaymentTab(
      rows.map((row) => row.student),
      tab.value,
    ),
  }));

  const handleExport = () => {
    downloadCsv({
      filename: `tolovlar-${todayStamp()}.csv`,
      columns: [
        { header: "ID", key: "id" },
        { header: "O'quvchi", value: (row) => row.student?.full_name ?? "" },
        { header: "Guruh", value: (row) => row.group?.name ?? "" },
        { header: "Summa (so'm)", value: (row) => Number(row.amount ?? 0) },
        { header: "To'lov sanasi", value: (row) => formatShortDate(row.date) },
        { header: "To'lov turi", value: (row) => row.payment_type ?? "" },
        {
          header: "Holati",
          value: (row) => (isDebtor(row.student) ? "Qarzdor" : "To'langan"),
        },
        { header: "Izoh", value: (row) => row.note ?? "" },
      ],
      rows: tabRows,
    });
  };

  const totalAmount = tabRows.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0,
  );

  const columns = [
    { key: "id", header: "id", width: 64 },
    {
      key: "student_id",
      header: "student_id",
      render: (row) => (
        <div>
          <p className="font-medium text-ink">
            {row.student?.full_name ?? "—"}
          </p>
          <p className="mt-0.5 text-[11.5px] text-muted">
            ID: {row.student_id ?? "—"}
          </p>
        </div>
      ),
    },
    {
      key: "group_id",
      header: "group_id",
      render: (row) => (
        <div>
          <p className="text-ink">{row.group?.name ?? "—"}</p>
          <p className="mt-0.5 text-[11.5px] text-muted">
            ID: {row.group_id ?? "—"}
          </p>
        </div>
      ),
    },
    {
      key: "amount",
      header: "amount",
      align: "right",
      render: (row) => (
        <span className="font-medium whitespace-nowrap text-ink">
          {formatSum(row.amount)}
        </span>
      ),
    },
    {
      key: "payment_type",
      header: "payment_type",
    },
    {
      key: "note",
      header: "note",
      render: (row) => row.note || "—",
    },
    {
      key: "date",
      header: "date",
      render: (row) => (
        <span className="whitespace-nowrap text-muted">
          {formatShortDate(row.date)}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (row) => (
        <div className="flex justify-end gap-1">
          <button
            type="button"
            onClick={() => openEdit(row)}
            aria-label="Tahrirlash"
            title="Tahrirlash"
            className="grid size-8 place-items-center rounded-lg text-muted transition hover:bg-canvas hover:text-brand"
          >
            <LuPencil className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(row)}
            aria-label="O'chirish"
            title="O'chirish"
            className="grid size-8 place-items-center rounded-lg text-muted transition hover:bg-rose-50 hover:text-rose-600"
          >
            <LuTrash2 className="size-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="To'lovlar"
        description="Bazadagi to'lovlar: student_id, group_id, amount, payment_type, note, date."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white shadow-sm shadow-brand/25 transition hover:bg-brand-dark focus:ring-2 focus:ring-brand/30 focus:outline-none"
          >
            <LuPlus className="size-4" />
            Yangi to'lov
          </button>
        }
      />

      <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <FilterTabs tabs={tabs} value={paymentTab} onChange={setPaymentTab} />
        <button
          type="button"
          onClick={handleExport}
          disabled={tabRows.length === 0}
          title="Joriy ro'yxatni CSV faylga yuklash"
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 text-[13px] font-medium text-ink shadow-sm transition hover:bg-canvas focus:ring-2 focus:ring-brand/30 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LuDownload className="size-4 text-brand" />
          Excel yuklab olish
        </button>
      </div>

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <SearchInput
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="O'quvchi, guruh, izoh yoki tur..."
          className="w-full sm:max-w-xs"
        />
        <Select
          value={studentFilter}
          onChange={(event) => setStudentFilter(event.target.value)}
          aria-label="O'quvchi bo'yicha filtr"
          className="h-9 w-full sm:w-52"
        >
          <option value="all">Barcha o'quvchilar</option>
          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.full_name}
            </option>
          ))}
        </Select>
        <Select
          value={groupFilter}
          onChange={(event) => setGroupFilter(event.target.value)}
          aria-label="Guruh bo'yicha filtr"
          className="h-9 w-full sm:w-52"
        >
          <option value="all">Barcha guruhlar</option>
          {groups.map((group) => (
            <option key={group.id} value={group.id}>
              {group.name}
            </option>
          ))}
        </Select>
        <Select
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}
          aria-label="To'lov turi bo'yicha filtr"
          className="h-9 w-full sm:w-48"
        >
          <option value="all">Barcha turlar</option>
          {PAYMENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>
      </div>

      {actionError ? (
        <ErrorNotice message={actionError} className="mb-4" />
      ) : null}
      {error ? <ErrorNotice message={error} className="mb-4" /> : null}

      <DataTable
        columns={columns}
        data={tabRows}
        loading={loading}
        emptyTitle="To'lov topilmadi"
        emptyDescription="Qidiruvni o'zgartiring yoki yangi to'lov qo'shing."
        emptyAction={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[12px] font-medium text-ink transition hover:bg-canvas"
          >
            <LuWallet className="size-3.5" />
            To'lov qo'shish
          </button>
        }
        footer={
          <span className="text-[11.5px] text-muted">
            Jami: {tabRows.length} ta yozuv · Summa: {formatSum(totalAmount)}
          </span>
        }
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "To'lovni tahrirlash" : "Yangi to'lov qo'shish"}
        description="Bu maydonlar backend 2 dagi payments modeliga yuboriladi."
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="inline-flex h-9 items-center justify-center rounded-lg border border-line bg-surface px-3.5 text-[13px] font-medium text-ink transition hover:bg-canvas"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              form="payment-form"
              disabled={saving}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white transition hover:bg-brand-dark disabled:opacity-70"
            >
              {saving ? "Saqlanmoqda..." : "Saqlash"}
            </button>
          </>
        }
      >
        <form
          id="payment-form"
          onSubmit={handleSubmit}
          className="space-y-4"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="O'quvchi"
              htmlFor="student_id"
              required
              hint="student_id"
            >
              <Select
                id="student_id"
                name="student_id"
                value={form.student_id}
                onChange={handleChange}
                className="h-auto py-2"
              >
                <option value="">O'quvchini tanlang</option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.full_name}
                  </option>
                ))}
              </Select>
            </FormField>
            <FormField
              label="Guruh"
              htmlFor="group_id"
              required
              hint="group_id"
            >
              <Select
                id="group_id"
                name="group_id"
                value={form.group_id}
                onChange={handleChange}
                className="h-auto py-2"
              >
                <option value="">Guruhni tanlang</option>
                {groups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.name}
                  </option>
                ))}
              </Select>
            </FormField>
            <FormField
              label="Summa"
              htmlFor="amount"
              required
              hint="amount (so'm)"
            >
              <input
                id="amount"
                name="amount"
                type="number"
                min="0"
                value={form.amount}
                onChange={handleChange}
                placeholder="500000"
                className="field-base"
              />
            </FormField>
            <FormField
              label="To'lov turi"
              htmlFor="payment_type"
              required
              hint="payment_type"
            >
              <input
                id="payment_type"
                name="payment_type"
                value={form.payment_type}
                onChange={handleChange}
                placeholder="Naqd"
                className="field-base"
              />
            </FormField>
            <FormField label="Izoh" htmlFor="note" hint="note">
              <input
                id="note"
                name="note"
                value={form.note}
                onChange={handleChange}
                placeholder="Oy to'lovi"
                className="field-base"
              />
            </FormField>
            <FormField label="Sana" htmlFor="date" required hint="date">
              <input
                id="date"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                className="field-base"
              />
            </FormField>
          </div>

          <ErrorNotice message={formError} />

          {students.length === 0 || groups.length === 0 ? (
            <p className="text-[11.5px] leading-5 text-muted">
              To'lov qo'shishdan oldin kamida bitta o'quvchi va bitta guruh
              yarating.
            </p>
          ) : null}
        </form>
      </Modal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        name={
          deleteTarget
            ? `${formatSum(deleteTarget.amount)} — ${deleteTarget.student?.full_name ?? ""}`
            : ""
        }
        title="To'lovni o'chirish"
        description="To'lov yozuvi o'chiriladi."
      />
    </>
  );
}
