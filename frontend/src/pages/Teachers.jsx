import { useState } from "react";
import { LuPencil, LuPlus, LuTrash2, LuUsers } from "react-icons/lu";
import ConfirmDeleteModal from "../components/common/ConfirmDeleteModal";
import DataTable from "../components/common/DataTable";
import ErrorNotice from "../components/common/ErrorNotice";
import FormField from "../components/common/FormField";
import Modal from "../components/common/Modal";
import PageHeader from "../components/common/PageHeader";
import PersonAvatar from "../components/common/PersonAvatar";
import SearchInput from "../components/common/SearchInput";
import Select from "../components/common/Select";
import useDebounce from "../hooks/useDebounce";
import useList from "../hooks/useList";
import { getErrorMessage } from "../services/api";
import * as teacherService from "../services/teacherService";

const emptyForm = {
  full_name: "",
  phone: "",
  specialty: "",
  salary_percent: "",
};
const SPECIALTIES = [
  "Ingliz tili",
  "Matematika",
  "Rus tili",
  "Dasturlash",
  "Fizika",
  "Kimyo",
  "Biologiya",
];

export default function Teachers() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);
  const [specialtyFilter, setSpecialtyFilter] = useState("all");

  const { rows, loading, error, reload } = useList(teacherService, {
    search: debouncedSearch,
    specialty: specialtyFilter,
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
      specialty: row.specialty ?? "",
      salary_percent: row.salary_percent ?? "",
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

    if (!form.full_name.trim() || !form.phone.trim() || !form.salary_percent) {
      setFormError(
        "Majburiy maydonlarni to'ldiring: full_name, phone, salary_percent.",
      );
      return;
    }

    const payload = {
      full_name: form.full_name.trim(),
      phone: form.phone.trim(),
      specialty: form.specialty.trim(),
      salary_percent: Number(form.salary_percent),
    };

    setSaving(true);
    setFormError("");

    try {
      if (editing) await teacherService.update(editing.id, payload);
      else await teacherService.create(payload);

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
      await teacherService.remove(deleteTarget.id);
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
          <PersonAvatar id={row.id} name={row.full_name} />
          <span className="font-medium text-ink">{row.full_name}</span>
        </span>
      ),
    },
    { key: "phone", header: "phone" },
    {
      key: "specialty",
      header: "specialty",
      render: (row) => row.specialty || "—",
    },
    {
      key: "salary_percent",
      header: "salary_percent",
      render: (row) => (
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          {row.salary_percent}
          <span className="text-[11px] text-muted">%</span>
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
        title="O'qituvchilar"
        description="Bazadagi o'qituvchilar: full_name, phone, specialty, salary_percent."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white shadow-sm shadow-brand/25 transition hover:bg-brand-dark focus:ring-2 focus:ring-brand/30 focus:outline-none"
          >
            <LuPlus className="size-4" />
            Yangi o'qituvchi
          </button>
        }
      />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <SearchInput
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Ism, telefon yoki mutaxassislik..."
          className="w-full sm:max-w-xs"
        />
        <Select
          value={specialtyFilter}
          onChange={(event) => setSpecialtyFilter(event.target.value)}
          aria-label="Mutaxassislik bo'yicha filtr"
          className="h-9 w-full sm:w-56"
        >
          <option value="all">Barcha mutaxassisliklar</option>
          {SPECIALTIES.map((item) => (
            <option key={item} value={item}>
              {item}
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
        emptyTitle="O'qituvchi topilmadi"
        emptyDescription="Qidiruvni o'zgartiring yoki yangi o'qituvchi qo'shing."
        emptyAction={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[12px] font-medium text-ink transition hover:bg-canvas"
          >
            <LuUsers className="size-3.5" />
            O'qituvchi qo'shish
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
        title={
          editing ? "O'qituvchini tahrirlash" : "Yangi o'qituvchi qo'shish"
        }
        description="Bu maydonlar backend 2 dagi teachers modeliga yuboriladi."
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
              form="teacher-form"
              disabled={saving}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white transition hover:bg-brand-dark disabled:opacity-70"
            >
              {saving ? "Saqlanmoqda..." : "Saqlash"}
            </button>
          </>
        }
      >
        <form
          id="teacher-form"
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
                placeholder="Karimov Jasur"
                className="field-base"
              />
            </FormField>
            <FormField label="Telefon" htmlFor="phone" required hint="phone">
              <input
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+998 90 123 45 67"
                className="field-base"
              />
            </FormField>
            <FormField
              label="Mutaxassislik"
              htmlFor="specialty"
              hint="specialty"
            >
              <input
                id="specialty"
                name="specialty"
                value={form.specialty}
                onChange={handleChange}
                placeholder="Ingliz tili"
                className="field-base"
              />
            </FormField>
            <FormField
              label="Maosh foizi"
              htmlFor="salary_percent"
              required
              hint="salary_percent (%)"
            >
              <input
                id="salary_percent"
                name="salary_percent"
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={form.salary_percent}
                onChange={handleChange}
                placeholder="40"
                className="field-base"
              />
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
        title="O'qituvchini o'chirish"
        description="O'qituvchi o'chiriladi. Unga bog'langan guruhlar ham o'chishi mumkin."
      />
    </>
  );
}
