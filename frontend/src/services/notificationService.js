import * as attendanceService from './attendanceService'
import * as leadService from './leadService'
import * as paymentService from './paymentService'
import * as studentService from './studentService'
import { formatShortDate, formatSum } from '../utils/format'

/**
 * Bildirishnomalar mavjud modullardan yig'iladi.
 * Yangi jadval kerak emas: students, leads, attendances, payments o'qiladi.
 * Har bir element: { id, type, title, description, date, to }.
 */

const MAX_PER_TYPE = 3

const recentFirst = (a, b) => new Date(b.date ?? 0) - new Date(a.date ?? 0)

export const buildNotifications = ({ students, leads, attendances, payments }) => {
  const debts = students
    .filter((student) => student.status === 'Qarzdor')
    .slice(0, MAX_PER_TYPE)
    .map((student) => ({
      id: `debt-${student.id}`,
      type: 'debt',
      title: "To'lov kutilmoqda",
      description: `${student.full_name} — ${formatSum(student.balance)} qarz`,
      date: student.updatedAt ?? student.createdAt,
      to: '/students',
    }))

  const newLeads = leads
    .filter((lead) => lead.status === 'Yangi')
    .slice(0, MAX_PER_TYPE)
    .map((lead) => ({
      id: `lead-${lead.id}`,
      type: 'lead',
      title: 'Yangi murojaat',
      description: `${lead.full_name} — ${lead.phone}${lead.course_name ? ` · ${lead.course_name}` : ''}`,
      date: lead.createdAt ?? lead.updatedAt,
      to: '/leads',
    }))

  const absences = attendances
    .filter((attendance) => attendance.status === 'Kelmadi')
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, MAX_PER_TYPE)
    .map((attendance) => ({
      id: `absence-${attendance.id}`,
      type: 'absence',
      title: 'Darsga kelmadi',
      description: `${attendance.student?.full_name ?? "O'quvchi"} — ${formatShortDate(attendance.date)}`,
      date: attendance.date,
      to: '/attendances',
    }))

  const latestPayments = payments
    .slice()
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, MAX_PER_TYPE)
    .map((payment) => ({
      id: `payment-${payment.id}`,
      type: 'payment',
      title: "To'lov qabul qilindi",
      description: `${payment.student?.full_name ?? "O'quvchi"} — ${formatSum(payment.amount)}`,
      date: payment.date,
      to: '/payments',
    }))

  return [...debts, ...newLeads, ...absences, ...latestPayments].sort(recentFirst)
}

export const getNotifications = async () => {
  const [students, leads, attendances, payments] = await Promise.all([
    studentService.getAll(),
    leadService.getAll(),
    attendanceService.getAll(),
    paymentService.getAll(),
  ])

  return buildNotifications({ students, leads, attendances, payments })
}
