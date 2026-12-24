import { useEffect, useState } from "react";
import {
  LuDownload,
  LuPencil,
  LuPlus,
  LuTrash2,
  LuUserCheck,
} from "react-icons/lu";
import ConfirmDeleteModal from "../components/common/ConfirmDeleteModal";
import DataTable from "../components/common/DataTable";
import ErrorNotice from "../components/common/ErrorNotice";
import FilterTabs from "../components/common/FilterTabs";
import FormField from "../components/common/FormField";
import Modal from "../components/common/Modal";
import PageHeader from "../components/common/PageHeader";
import PersonAvatar from "../components/common/PersonAvatar";
import SearchInput from "../components/common/SearchInput";
import Select from "../components/common/Select";
import StatusBadge from "../components/common/StatusBadge";
import useDebounce from "../hooks/useDebounce";
import useList from "../hooks/useList";
import { getErrorMessage } from "../services/api";
import * as groupService from "../services/groupService";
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
  full_name: "",
  phone: "",
  group_id: "",
  balance: "",
  status: "Faol",
};
const STATUSES = ["Faol", "Qarzdor", "Ta'tilda", "Bitirgan"];

export default function Students() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);
  const [statusFilter, setStatusFilter] = useState("all");
  const [groupFilter, setGroupFilter] = useState("all");
  const [paymentTab, setPaymentTab] = useState("all");

  const { rows, loading, error, reload } = useList(studentService, {
    search: debouncedSearch,
    status: statusFilter,
    group_id: groupFilter,
  });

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
      full_name: row.full_name ?? "",
      phone: row.phone ?? "",
      group_id: row.group_id ?? "",
      balance: row.balance ?? "",
      status: row.status ?? "Faol",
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

    if (
      !form.full_name.trim() ||
      !form.phone.trim() ||
      !form.group_id ||
      !form.balance
    ) {
      setFormError(
        "Majburiy maydonlarni to'ldiring: full_name, phone, group_id, balance.",
      );
      return;
    }

    const payload = {
      full_name: form.full_name.trim(),
      phone: form.phone.trim(),
      group_id: Number(form.group_id),
      balance: Number(form.balance),
      status: form.status,
    };

    setSaving(true);
    setFormError("");

    try {
      if (editing) await studentService.update(editing.id, payload);
      else await studentService.create(payload);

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
      await studentService.remove(deleteTarget.id);
      setDeleteTarget(null);
      await reload();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const tabRows = rows.filter((row) => matchesPaymentTab(row, paymentTab));

  const tabs = PAYMENT_TABS.map((tab) => ({
    ...tab,
    count: countByPaymentTab(rows, tab.value),
  }));

  const handleExport = () => {
    downloadCsv({
      filename: `oquvchilar-${todayStamp()}.csv`,
      columns: [
        { header: "ID", key: "id" },
        { header: "F.I.Sh.", key: "full_name" },
        { header: "Telefon", key: "phone" },
        { header: "Guruh", value: (row) => row.group?.name ?? "" },
        {
          header: "O'qituvchi",
          value: (row) => row.group?.teacher?.full_name ?? "",
        },
        { header: "Balans (so'm)", value: (row) => Number(row.balance ?? 0) },
        {
          header: "To'lov holati",
          value: (row) => (isDebtor(row) ? "Qarzdor" : "To'langan"),
        },
        {
          header: "Qo'shilgan sana",
          value: (row) => formatShortDate(row.createdAt),
        },
      ],
      rows: tabRows,
    });
  };

  const columns = [
    { key: "id", header: "id", width: 64 },
    {
      key: "full_name",
      header: "full_name",
      render: (row) => (
        <span className="inline-flex items-center gap-2.5">
          <PersonAvatar id={row.id} name={row.full_name} />
          <span className="font-medium text-ink">{row.full_name}</span>
        </span>
      ),
    },
    { key: "phone", header: "phone" },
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
      key: "balance",
      header: "balance",
      align: "right",
      render: (row) => (
        <span className="font-medium whitespace-nowrap text-ink">
          {formatSum(row.balance)}
        </span>
      ),
    },
    {
      key: "status",
      header: "status",
      render: (row) => <StatusBadge status={row.status} />,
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
        title="O'quvchilar"
        description="Bazadagi o'quvchilar: full_name, phone, group_id, balance, status."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white shadow-sm shadow-brand/25 transition hover:bg-brand-dark focus:ring-2 focus:ring-brand/30 focus:outline-none"
          >
            <LuPlus className="size-4" />
            Yangi o'quvchi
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

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <SearchInput
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Ism, telefon, status yoki guruh..."
          className="w-full sm:max-w-xs"
        />
        <Select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          aria-label="Status bo'yicha filtr"
          className="h-9 w-full sm:w-48"
        >
          <option value="all">Barcha statuslar</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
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
      </div>

      {actionError ? (
        <ErrorNotice message={actionError} className="mb-4" />
      ) : null}
      {error ? <ErrorNotice message={error} className="mb-4" /> : null}

      <DataTable
        columns={columns}
        data={tabRows}
        loading={loading}
        emptyTitle="O'quvchi topilmadi"
        emptyDescription="Qidiruvni o'zgartiring yoki yangi o'quvchi qo'shing."
        emptyAction={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[12px] font-medium text-ink transition hover:bg-canvas"
          >
            <LuUserCheck className="size-3.5" />
            O'quvchi qo'shish
          </button>
        }
        footer={
          <span className="text-[11.5px] text-muted">
            Jami: {tabRows.length} ta yozuv
          </span>
        }
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "O'quvchini tahrirlash" : "Yangi o'quvchi qo'shish"}
        description="Bu maydonlar backend 2 dagi students modeliga yuboriladi."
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
              form="student-form"
              disabled={saving}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white transition hover:bg-brand-dark disabled:opacity-70"
            >
              {saving ? "Saqlanmoqda..." : "Saqlash"}
            </button>
          </>
        }
      >
        <form
          id="student-form"
          onSubmit={handleSubmit}
          className="space-y-4"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Ism familiya"
              htmlFor="full_name"
              required
              hint="full_name"
            >
              <input
                id="full_name"
                name="full_name"
                value={form.full_name}
                onChange={handleChange}
                placeholder="Saidova Madina"
                className="field-base"
              />
            </FormField>
            <FormField label="Telefon" htmlFor="phone" required hint="phone">
              <input
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+998 91 234 56 78"
                className="field-base"
              />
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
            <FormField label="Balans" htmlFor="balance" required hint="balance">
              <input
                id="balance"
                name="balance"
                type="number"
                value={form.balance}
                onChange={handleChange}
                placeholder="0"
                className="field-base"
              />
            </FormField>
            <FormField label="Status" htmlFor="status" required hint="status">
              <Select
                id="status"
                name="status"
                value={form.status}
                onChange={handleChange}
                className="h-auto py-2"
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </Select>
            </FormField>
          </div>

          <ErrorNotice message={formError} />

          {groups.length === 0 ? (
            <p className="text-[11.5px] leading-5 text-muted">
              O'quvchi qo'shishdan oldin kamida bitta guruh yarating.
            </p>
          ) : null}
        </form>
      </Modal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        name={deleteTarget?.full_name ?? ""}
        title="O'quvchini o'chirish"
        description="O'quvchi o'chiriladi. Unga bog'langan davomat va to'lovlar ham o'chishi mumkin."
      />
    </>
  );
}
