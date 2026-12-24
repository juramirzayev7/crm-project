import { useState } from "react";
import { LuBookOpen, LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
import ConfirmDeleteModal from "../components/common/ConfirmDeleteModal";
import DataTable from "../components/common/DataTable";
import ErrorNotice from "../components/common/ErrorNotice";
import FormField from "../components/common/FormField";
import Modal from "../components/common/Modal";
import PageHeader from "../components/common/PageHeader";
import SearchInput from "../components/common/SearchInput";
import useDebounce from "../hooks/useDebounce";
import useList from "../hooks/useList";
import { getErrorMessage } from "../services/api";
import * as courseService from "../services/courseService";
import { formatSum } from "../utils/format";

const emptyForm = {
  title: "",
  description: "",
  price: "",
  duration_months: "",
};

export default function Courses() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);

  const { rows, loading, error, reload } = useList(courseService, {
    search: debouncedSearch,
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
      title: row.title ?? "",
      description: row.description ?? "",
      price: row.price ?? "",
      duration_months: row.duration_months ?? "",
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

    if (!form.title.trim() || !form.price || !form.duration_months) {
      setFormError(
        "Majburiy maydonlarni to'ldiring: title, price, duration_months.",
      );
      return;
    }

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      duration_months: Number(form.duration_months),
    };

    setSaving(true);
    setFormError("");

    try {
      if (editing) await courseService.update(editing.id, payload);
      else await courseService.create(payload);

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
      await courseService.remove(deleteTarget.id);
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
      key: "title",
      header: "title",
      render: (row) => (
        <span className="font-medium text-ink">{row.title}</span>
      ),
    },
    {
      key: "description",
      header: "description",
      render: (row) => (
        <span className="line-clamp-2 max-w-sm text-muted">
          {row.description || "—"}
        </span>
      ),
    },
    {
      key: "price",
      header: "price",
      align: "right",
      render: (row) => (
        <span className="font-medium whitespace-nowrap text-ink">
          {formatSum(row.price)}
        </span>
      ),
    },
    {
      key: "duration_months",
      header: "duration_months",
      render: (row) => (
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          {row.duration_months}
          <span className="text-[11px] text-muted">oy</span>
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
        title="Kurslar"
        description="Bazadagi kurslar: title, price va duration_months."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white shadow-sm shadow-brand/25 transition hover:bg-brand-dark focus:ring-2 focus:ring-brand/30 focus:outline-none"
          >
            <LuPlus className="size-4" />
            Yangi kurs
          </button>
        }
      />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <SearchInput
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Kurs nomi yoki tavsif..."
          className="w-full sm:max-w-xs"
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
        emptyTitle="Kurs topilmadi"
        emptyDescription="Qidiruvni o'zgartiring yoki yangi kurs qo'shing."
        emptyAction={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[12px] font-medium text-ink transition hover:bg-canvas"
          >
            <LuBookOpen className="size-3.5" />
            Kurs qo'shish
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
        title={editing ? "Kursni tahrirlash" : "Yangi kurs qo'shish"}
        description="Bu maydonlar backend 2 dagi courses modeliga yuboriladi."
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
              form="course-form"
              disabled={saving}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white transition hover:bg-brand-dark disabled:opacity-70"
            >
              {saving ? "Saqlanmoqda..." : "Saqlash"}
            </button>
          </>
        }
      >
        <form
          id="course-form"
          onSubmit={handleSubmit}
          className="space-y-4"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Sarlavha" htmlFor="title" required hint="title">
              <input
                id="title"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Ingliz tili"
                className="field-base"
              />
            </FormField>
            <FormField label="Tavsif" htmlFor="description" hint="description">
              <input
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Umumiy ingliz tili kursi"
                className="field-base"
              />
            </FormField>
            <FormField
              label="Narx"
              htmlFor="price"
              required
              hint="price (so'm)"
            >
              <input
                id="price"
                name="price"
                type="number"
                min="0"
                value={form.price}
                onChange={handleChange}
                placeholder="500000"
                className="field-base"
              />
            </FormField>
            <FormField
              label="Davomiylik (oy)"
              htmlFor="duration_months"
              required
              hint="duration_months"
            >
              <input
                id="duration_months"
                name="duration_months"
                type="number"
                min="1"
                value={form.duration_months}
                onChange={handleChange}
                placeholder="6"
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
        name={deleteTarget?.title ?? ""}
        title="Kursni o'chirish"
        description="Kurs o'chiriladi. Unga bog'langan guruhlar ham o'chishi mumkin."
      />
    </>
  );
}
