import { useEffect, useState } from "react";
import {
  LuBanknote,
  LuBookOpen,
  LuClipboardList,
  LuGraduationCap,
  LuUserCheck,
  LuUsers,
  LuWallet,
} from "react-icons/lu";
import { Link } from "react-router-dom";
import DataTable from "../components/common/DataTable";
import ErrorNotice from "../components/common/ErrorNotice";
import PageHeader from "../components/common/PageHeader";
import StatCard from "../components/common/StatCard";
import StatusBadge from "../components/common/StatusBadge";
import { images } from "../config/appConfigImages";
import { getErrorMessage } from "../services/api";
import * as courseService from "../services/courseService";
import * as groupService from "../services/groupService";
import * as leadService from "../services/leadService";
import * as paymentService from "../services/paymentService";
import * as studentService from "../services/studentService";
import * as teacherService from "../services/teacherService";
import { getUser } from "../utils/auth";
import { formatNumber, formatShortDate, formatSum } from "../utils/format";

const LEAD_ORDER = [
  "Yangi",
  "Bog'lanildi",
  "Sotuvga aylantirildi",
  "Rad etildi",
];
const LEAD_COLORS = {
  Yangi: "bg-sky-500",
  "Bog'lanildi": "bg-amber-500",
  "Sotuvga aylantirildi": "bg-emerald-500",
  "Rad etildi": "bg-rose-400",
};

const studentColumns = [
  {
    key: "student",
    header: "O'quvchi",
    render: (row) => (
      <div>
        <p className="font-medium text-ink">{row.full_name}</p>
        <p className="mt-0.5 text-[11.5px] text-muted">
          {row.group?.name ?? `group_id: ${row.group_id}`}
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
    key: "createdAt",
    header: "Sana",
    render: (row) => (
      <span className="whitespace-nowrap text-muted">
        {formatShortDate(row.createdAt)}
      </span>
    ),
  },
  {
    key: "status",
    header: "status",
    render: (row) => <StatusBadge status={row.status} />,
  },
];

const paymentColumns = [
  {
    key: "student",
    header: "O'quvchi",
    render: (row) => (
      <div>
        <p className="font-medium text-ink">
          {row.student?.full_name ?? `#${row.student_id}`}
        </p>
        <p className="mt-0.5 text-[11.5px] text-muted">
          {row.group?.name ?? `group_id: ${row.group_id}`}
        </p>
      </div>
    ),
  },
  { key: "payment_type", header: "payment_type" },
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
    key: "date",
    header: "date",
    render: (row) => (
      <span className="whitespace-nowrap text-muted">
        {formatShortDate(row.date)}
      </span>
    ),
  },
];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    Promise.all([
      courseService.getAll(),
      teacherService.getAll(),
      groupService.getAll(),
      studentService.getAll(),
      leadService.getAll(),
      paymentService.getAll(),
    ])
      .then(([courses, teachers, groups, students, leads, payments]) => {
        if (!active) return;
        setData({ courses, teachers, groups, students, leads, payments });
        setError("");
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err));
      });

    return () => {
      active = false;
    };
  }, []);

  const students = data?.students ?? [];
  const payments = data?.payments ?? [];
  const leads = data?.leads ?? [];
  const totalPaid = payments.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0,
  );
  const debtorCount = students.filter(
    (student) => student.status === "Qarzdor",
  ).length;
  const activeStudents = students.filter(
    (student) => student.status === "Faol",
  ).length;
  const maxLeadCount = Math.max(
    1,
    ...LEAD_ORDER.map(
      (status) => leads.filter((lead) => lead.status === status).length,
    ),
  );

  return (
    <>
      <PageHeader
        title="Umumiy ko'rinish"
        description="O'quv markazi bo'yicha asosiy ko'rsatkichlar va so'nggi harakatlar."
      />

      <section className="relative mb-5 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="absolute inset-y-0 right-0 w-1/2 sm:w-2/5">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-indigo-50 to-sky-50" />
          <img
            src={images.dashboardBanner}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/75 to-surface/10" />
        </div>

        <div className="relative max-w-xl px-5 py-5 sm:px-6">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-brand uppercase">
            Xush kelibsiz
          </p>
          <h2 className="mt-1.5 text-[17px] leading-6 font-semibold tracking-tight text-ink">
            {getUser()?.name ?? "Administrator"}, bugungi ishlarni boshlaymizmi?
          </h2>
          <p className="mt-1 max-w-md text-[12.5px] leading-5 text-muted">
            O&apos;quvchilar, guruhlar va to&apos;lovlar holati quyida. Yangi
            murojaatlarga e&apos;tibor bering.
          </p>
        </div>
      </section>

      {error ? <ErrorNotice message={error} className="mb-4" /> : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {!data && !error
          ? Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-[112px] animate-pulse rounded-xl border border-line bg-surface"
              />
            ))
          : null}

        {data ? (
          <>
            <StatCard
              label="O'quvchilar"
              value={formatNumber(students.length)}
              icon={LuUserCheck}
              hint={`${activeStudents} ta faol, ${debtorCount} ta qarzdor`}
            />
            <StatCard
              label="Kurslar"
              value={formatNumber(data.courses.length)}
              icon={LuBookOpen}
              hint={`${data.teachers.length} ta o'qituvchi`}
            />
            <StatCard
              label="Guruhlar"
              value={formatNumber(data.groups.length)}
              icon={LuGraduationCap}
              hint="O'quv guruhlari soni"
            />
            <StatCard
              label="Jami tushum"
              value={formatSum(totalPaid, { withCurrency: false })}
              icon={LuWallet}
              hint="so'm, payments summasi"
            />
          </>
        ) : null}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <section className="min-w-0 lg:col-span-2">
          <div className="mb-2.5 flex items-center justify-between px-0.5">
            <div className="flex items-center gap-2">
              <LuUserCheck className="size-4 text-subtle" />
              <h2 className="text-[13.5px] font-semibold text-ink">
                So'nggi o'quvchilar
              </h2>
            </div>
            <Link
              to="/students"
              className="text-[12px] font-medium text-brand transition hover:text-brand-dark"
            >
              Barchasi
            </Link>
          </div>
          <DataTable
            columns={studentColumns}
            data={students.slice(0, 5)}
            loading={!data && !error}
            emptyTitle="O'quvchi yo'q"
            emptyDescription="O'quvchilar bo'limida yangi o'quvchi qo'shing."
          />
        </section>

        <section className="min-w-0">
          <div className="mb-2.5 flex items-center gap-2 px-0.5">
            <LuClipboardList className="size-4 text-subtle" />
            <h2 className="text-[13.5px] font-semibold text-ink">
              Lidlar holati
            </h2>
          </div>
          <div className="rounded-xl border border-line bg-surface p-4 sm:p-5">
            {!data ? (
              <div className="space-y-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-8 animate-pulse rounded bg-canvas"
                  />
                ))}
              </div>
            ) : (
              <ul className="space-y-4">
                {LEAD_ORDER.map((status) => {
                  const count = leads.filter(
                    (lead) => lead.status === status,
                  ).length;
                  const width = Math.round((count / maxLeadCount) * 100);

                  return (
                    <li key={status}>
                      <div className="mb-1.5 flex items-center justify-between text-[12px]">
                        <span className="font-medium text-ink">{status}</span>
                        <span className="text-muted">{count} ta</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-canvas">
                        <div
                          className={`h-full rounded-full ${LEAD_COLORS[status] ?? "bg-brand"}`}
                          style={{ width: `${width}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
              <span className="text-[11.5px] text-muted">Jami murojaatlar</span>
              <span className="text-[12.5px] font-semibold text-ink">
                {data ? leads.length : "—"}
              </span>
            </div>
          </div>
        </section>
      </div>

      <section className="mt-5">
        <div className="mb-2.5 flex items-center justify-between px-0.5">
          <div className="flex items-center gap-2">
            <LuBanknote className="size-4 text-subtle" />
            <h2 className="text-[13.5px] font-semibold text-ink">
              So'nggi to'lovlar
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted">
              <LuUsers className="size-3.5" />
              Qarzdor o&apos;quvchilar:{" "}
              <span className="font-medium text-rose-600">
                {debtorCount} ta
              </span>
            </span>
            <Link
              to="/payments"
              className="text-[12px] font-medium text-brand transition hover:text-brand-dark"
            >
              Barchasi
            </Link>
          </div>
        </div>
        <DataTable
          loading={!data && !error}
          data={payments.slice(0, 5)}
          columns={paymentColumns}
          emptyTitle="To'lov yo'q"
          emptyDescription="To'lovlar bo'limida yangi to'lov qo'shing."
          footer={
            <span className="text-[11.5px] text-muted">
              Jami tushum: {formatSum(totalPaid)}
            </span>
          }
        />
      </section>
    </>
  );
}
