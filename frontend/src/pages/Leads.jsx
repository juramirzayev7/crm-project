import { useState } from "react";
import { LuClipboardList, LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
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
import * as leadService from "../services/leadService";
import { initialsFromName } from "../utils/format";

const emptyForm = {
  full_name: "",
  phone: "",
  course_name: "",
  status: "Yangi",
};
const STATUSES = ["Yangi", "Bog'lanildi", "Sotuvga aylantirildi", "Rad etildi"];

export default function Leads() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);
  const [statusFilter, setStatusFilter] = useState("all");

  const { rows, loading, error, reload } = useList(leadService, {
    search: debouncedSearch,
    status: statusFilter,
  });

  const [actionError, setActionError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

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
      course_name: row.course_name ?? "",
      status: row.status ?? "Yangi",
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

    if (!form.full_name.trim() || !form.phone.trim()) {
      setFormError("Majburiy maydonlarni to'ldiring: full_name, phone.");
      return;
    }

    const payload = {
      full_name: form.full_name.trim(),
      phone: form.phone.trim(),
      course_name: form.course_name.trim(),
      status: form.status,
    };

    setSaving(true);
    setFormError("");

    try {
      if (editing) await leadService.update(editing.id, payload);
      else await leadService.create(payload);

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
      await leadService.remove(deleteTarget.id);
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
      key: "full_name",
      header: "full_name",
      render: (row) => (
        <span className="inline-flex items-center gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-[11px] font-semibold text-brand">
            {initialsFromName(row.full_name)}
          </span>
          <span className="font-medium text-ink">{row.full_name}</span>
        </span>
      ),
    },
    { key: "phone", header: "phone" },
    {
      key: "course_name",
      header: "course_name",
      render: (row) => row.course_name || "—",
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
        title="Lidlar"
        description="Bazadagi murojaatlar: full_name, phone, course_name, status."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white shadow-sm shadow-brand/25 transition hover:bg-brand-dark focus:ring-2 focus:ring-brand/30 focus:outline-none"
          >
            <LuPlus className="size-4" />
            Yangi lid
          </button>
        }
      />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <SearchInput
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Ism, telefon, kurs yoki status..."
          className="w-full sm:max-w-xs"
        />
        <Select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          aria-label="Status bo'yicha filtr"
          className="h-9 w-full sm:w-56"
        >
          <option value="all">Barcha statuslar</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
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
        data={rows}
        loading={loading}
        emptyTitle="Lid topilmadi"
        emptyDescription="Qidiruvni o'zgartiring yoki yangi lid qo'shing."
        emptyAction={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[12px] font-medium text-ink transition hover:bg-canvas"
          >
            <LuClipboardList className="size-3.5" />
            Lid qo'shish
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
        title={editing ? "Lidni tahrirlash" : "Yangi lid qo'shish"}
        description="Bu maydonlar backend 2 dagi leads modeliga yuboriladi."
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
              form="lead-form"
              disabled={saving}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white transition hover:bg-brand-dark disabled:opacity-70"
            >
              {saving ? "Saqlanmoqda..." : "Saqlash"}
            </button>
          </>
        }
      >
        <form
          id="lead-form"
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
                placeholder="Xolova Ziyoda"
                className="field-base"
              />
            </FormField>
            <FormField label="Telefon" htmlFor="phone" required hint="phone">
              <input
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+998 90 000 00 00"
                className="field-base"
              />
            </FormField>
            <FormField
              label="Kurs nomi"
              htmlFor="course_name"
              hint="course_name"
            >
              <input
                id="course_name"
                name="course_name"
                value={form.course_name}
                onChange={handleChange}
                placeholder="Ingliz tili"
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
        </form>
      </Modal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        name={deleteTarget?.full_name ?? ""}
        title="Lidni o'chirish"
        description="Lid o'chiriladi. Bu amalni bekor qilib bo'lmaydi."
      />
    </>
  );
}
