import { useEffect, useState } from "react";
import { LuCalendarCheck, LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
import ConfirmDeleteModal from "../components/common/ConfirmDeleteModal";
import DataTable from "../components/common/DataTable";
import ErrorNotice from "../components/common/ErrorNotice";
import FormField from "../components/common/FormField";
import Modal from "../components/common/Modal";
import PageHeader from "../components/common/PageHeader";
import SearchInput from "../components/common/SearchInput";
import Select from "../components/common/Select";
import StatusBadge from "../components/common/StatusBadge";
import useDebounce from "../hooks/useDebounce";
import useList from "../hooks/useList";
import { getErrorMessage } from "../services/api";
import * as attendanceService from "../services/attendanceService";
import * as groupService from "../services/groupService";
import * as studentService from "../services/studentService";
import { formatShortDate } from "../utils/format";

const emptyForm = { student_id: "", group_id: "", date: "", status: "Keldi" };
const STATUSES = ["Keldi", "Kelmadi", "Kechikdi", "Sababli"];

export default function Attendances() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);
  const [statusFilter, setStatusFilter] = useState("all");
  const [groupFilter, setGroupFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");

  const { rows, loading, error, reload } = useList(attendanceService, {
    search: debouncedSearch,
    status: statusFilter,
    group_id: groupFilter,
    date: dateFilter,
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
      date: row.date ?? "",
      status: row.status ?? "Keldi",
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

    if (!form.student_id || !form.group_id || !form.date) {
      setFormError(
        "Majburiy maydonlarni to'ldiring: student_id, group_id, date.",
      );
      return;
    }

    const payload = {
      student_id: Number(form.student_id),
      group_id: Number(form.group_id),
      date: form.date,
      status: form.status,
    };

    setSaving(true);
    setFormError("");

    try {
      if (editing) await attendanceService.update(editing.id, payload);
      else await attendanceService.create(payload);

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
      await attendanceService.remove(deleteTarget.id);
      setDeleteTarget(null);
      await reload();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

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
      key: "date",
      header: "date",
      render: (row) => (
        <span className="whitespace-nowrap text-muted">
          {formatShortDate(row.date)}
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
        title="Davomat"
        description="Bazadagi davomat: student_id, group_id, date, status."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white shadow-sm shadow-brand/25 transition hover:bg-brand-dark focus:ring-2 focus:ring-brand/30 focus:outline-none"
          >
            <LuPlus className="size-4" />
            Yangi davomat
          </button>
        }
      />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <SearchInput
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="O'quvchi, guruh yoki status..."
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
        <input
          type="date"
          value={dateFilter}
          onChange={(event) => setDateFilter(event.target.value)}
          aria-label="Sana bo'yicha filtr"
          className="field-base h-9 w-full sm:w-44"
        />
      </div>

      {actionError ? (
        <ErrorNotice message={actionError} className="mb-4" />
      ) : null}
      {error ? <ErrorNotice message={error} className="mb-4" /> : null}

      <DataTable
        columns={columns}
        data={rows}
        loading={loading}
        emptyTitle="Davomat topilmadi"
        emptyDescription="Qidiruvni o'zgartiring yoki yangi davomat qo'shing."
        emptyAction={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[12px] font-medium text-ink transition hover:bg-canvas"
          >
            <LuCalendarCheck className="size-3.5" />
            Davomat qo'shish
          </button>
        }
        footer={
          <span className="text-[11.5px] text-muted">
            Jami: {rows.length} ta yozuv
          </span>
        }
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Davomatni tahrirlash" : "Yangi davomat qo'shish"}
        description="Bu maydonlar backend 2 dagi attendances modeliga yuboriladi."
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
              form="attendance-form"
              disabled={saving}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white transition hover:bg-brand-dark disabled:opacity-70"
            >
              {saving ? "Saqlanmoqda..." : "Saqlash"}
            </button>
          </>
        }
      >
        <form
          id="attendance-form"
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

          {students.length === 0 || groups.length === 0 ? (
            <p className="text-[11.5px] leading-5 text-muted">
              Davomat qo'shishdan oldin kamida bitta o'quvchi va bitta guruh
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
            ? `${deleteTarget.student?.full_name ?? "O'quvchi"} — ${formatShortDate(deleteTarget.date)}`
            : ""
        }
        title="Davomatni o'chirish"
        description="Davomat yozuvi o'chiriladi."
      />
    </>
  );
}
