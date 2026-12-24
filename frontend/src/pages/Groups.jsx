import { useEffect, useState } from "react";
import { LuGraduationCap, LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
import ConfirmDeleteModal from "../components/common/ConfirmDeleteModal";
import DataTable from "../components/common/DataTable";
import ErrorNotice from "../components/common/ErrorNotice";
import FormField from "../components/common/FormField";
import Modal from "../components/common/Modal";
import PageHeader from "../components/common/PageHeader";
import SearchInput from "../components/common/SearchInput";
import Select from "../components/common/Select";
import useDebounce from "../hooks/useDebounce";
import useList from "../hooks/useList";
import { getErrorMessage } from "../services/api";
import * as courseService from "../services/courseService";
import * as groupService from "../services/groupService";
import * as teacherService from "../services/teacherService";

const emptyForm = {
  name: "",
  course_id: "",
  teacher_id: "",
  days: "",
  time: "",
};

export default function Groups() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);
  const [courseFilter, setCourseFilter] = useState("all");
  const [teacherFilter, setTeacherFilter] = useState("all");

  const { rows, loading, error, reload } = useList(groupService, {
    search: debouncedSearch,
    course_id: courseFilter,
    teacher_id: teacherFilter,
  });

  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [actionError, setActionError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    courseService
      .getAll()
      .then(setCourses)
      .catch(() => setCourses([]));
    teacherService
      .getAll()
      .then(setTeachers)
      .catch(() => setTeachers([]));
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
      name: row.name ?? "",
      course_id: row.course_id ?? "",
      teacher_id: row.teacher_id ?? "",
      days: row.days ?? "",
      time: row.time ?? "",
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

    if (!form.name.trim() || !form.course_id || !form.teacher_id) {
      setFormError(
        "Majburiy maydonlarni to'ldiring: name, course_id, teacher_id.",
      );
      return;
    }

    const payload = {
      name: form.name.trim(),
      course_id: Number(form.course_id),
      teacher_id: Number(form.teacher_id),
      days: form.days.trim(),
      time: form.time.trim(),
    };

    setSaving(true);
    setFormError("");

    try {
      if (editing) await groupService.update(editing.id, payload);
      else await groupService.create(payload);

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
      await groupService.remove(deleteTarget.id);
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
      key: "name",
      header: "name",
      render: (row) => <span className="font-medium text-ink">{row.name}</span>,
    },
    {
      key: "course_id",
      header: "course_id",
      render: (row) => (
        <div>
          <p className="text-ink">{row.course?.title ?? "—"}</p>
          <p className="mt-0.5 text-[11.5px] text-muted">
            ID: {row.course_id ?? "—"}
          </p>
        </div>
      ),
    },
    {
      key: "teacher_id",
      header: "teacher_id",
      render: (row) => (
        <div>
          <p className="text-ink">{row.teacher?.full_name ?? "—"}</p>
          <p className="mt-0.5 text-[11.5px] text-muted">
            ID: {row.teacher_id ?? "—"}
          </p>
        </div>
      ),
    },
    { key: "days", header: "days", render: (row) => row.days || "—" },
    { key: "time", header: "time", render: (row) => row.time || "—" },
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
        title="Guruhlar"
        description="Bazadagi guruhlar: name, course_id, teacher_id, days, time."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white shadow-sm shadow-brand/25 transition hover:bg-brand-dark focus:ring-2 focus:ring-brand/30 focus:outline-none"
          >
            <LuPlus className="size-4" />
            Yangi guruh
          </button>
        }
      />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <SearchInput
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Guruh, kurs, o'qituvchi, kun yoki vaqt..."
          className="w-full sm:max-w-xs"
        />
        <Select
          value={courseFilter}
          onChange={(event) => setCourseFilter(event.target.value)}
          aria-label="Kurs bo'yicha filtr"
          className="h-9 w-full sm:w-52"
        >
          <option value="all">Barcha kurslar</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </Select>
        <Select
          value={teacherFilter}
          onChange={(event) => setTeacherFilter(event.target.value)}
          aria-label="O'qituvchi bo'yicha filtr"
          className="h-9 w-full sm:w-52"
        >
          <option value="all">Barcha o'qituvchilar</option>
          {teachers.map((teacher) => (
            <option key={teacher.id} value={teacher.id}>
              {teacher.full_name}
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
        emptyTitle="Guruh topilmadi"
        emptyDescription="Qidiruvni o'zgartiring yoki yangi guruh qo'shing."
        emptyAction={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-[12px] font-medium text-ink transition hover:bg-canvas"
          >
            <LuGraduationCap className="size-3.5" />
            Guruh qo'shish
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
        title={editing ? "Guruhni tahrirlash" : "Yangi guruh qo'shish"}
        description="Bu maydonlar backend 2 dagi groups modeliga yuboriladi."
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
              form="group-form"
              disabled={saving}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-brand px-3.5 text-[13px] font-medium text-white transition hover:bg-brand-dark disabled:opacity-70"
            >
              {saving ? "Saqlanmoqda..." : "Saqlash"}
            </button>
          </>
        }
      >
        <form
          id="group-form"
          onSubmit={handleSubmit}
          className="space-y-4"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Guruh nomi" htmlFor="name" required hint="name">
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="ENG-101"
                className="field-base"
              />
            </FormField>
            <FormField
              label="Kurs"
              htmlFor="course_id"
              required
              hint="course_id"
            >
              <Select
                id="course_id"
                name="course_id"
                value={form.course_id}
                onChange={handleChange}
                className="h-auto py-2"
              >
                <option value="">Kursni tanlang</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                  </option>
                ))}
              </Select>
            </FormField>
            <FormField
              label="O'qituvchi"
              htmlFor="teacher_id"
              required
              hint="teacher_id"
            >
              <Select
                id="teacher_id"
                name="teacher_id"
                value={form.teacher_id}
                onChange={handleChange}
                className="h-auto py-2"
              >
                <option value="">O'qituvchini tanlang</option>
                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.full_name}
                  </option>
                ))}
              </Select>
            </FormField>
            <FormField label="Kunlar" htmlFor="days" hint="days">
              <input
                id="days"
                name="days"
                value={form.days}
                onChange={handleChange}
                placeholder="Dushanba, Chorshanba, Juma"
                className="field-base"
              />
            </FormField>
            <FormField label="Vaqt" htmlFor="time" hint="time">
              <input
                id="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                placeholder="14:00 - 16:00"
                className="field-base"
              />
            </FormField>
          </div>

          <ErrorNotice message={formError} />

          {courses.length === 0 || teachers.length === 0 ? (
            <p className="text-[11.5px] leading-5 text-muted">
              Guruh qo'shishdan oldin kamida bitta kurs va bitta o'qituvchi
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
        name={deleteTarget?.name ?? ""}
        title="Guruhni o'chirish"
        description="Guruh o'chiriladi. Unga bog'langan o'quvchilar ham o'chishi mumkin."
      />
    </>
  );
}
