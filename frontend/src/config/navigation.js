import {
  LuBookOpen,
  LuCalendarCheck,
  LuClipboardList,
  LuGraduationCap,
  LuLayoutDashboard,
  LuUserCheck,
  LuUsers,
  LuWallet,
} from "react-icons/lu";

/**
 * Yagona navigatsiya manbasi. Har bir yo'l backend 2 dagi modulga mos:
 * /courses, /teachers, /groups, /students, /leads, /attendances, /payments.
 */
export const navSections = [
  {
    title: "Asosiy",
    items: [
      { label: "Dashboard", path: "/", icon: LuLayoutDashboard, end: true },
    ],
  },
  {
    title: "O'quv jarayoni",
    items: [
      { label: "Kurslar", path: "/courses", icon: LuBookOpen },
      { label: "O'qituvchilar", path: "/teachers", icon: LuUsers },
      { label: "Guruhlar", path: "/groups", icon: LuGraduationCap },
      { label: "O'quvchilar", path: "/students", icon: LuUserCheck },
    ],
  },
  {
    title: "Murojaatlar va moliya",
    items: [
      { label: "Lidlar", path: "/leads", icon: LuClipboardList },
      { label: "Davomat", path: "/attendances", icon: LuCalendarCheck },
      { label: "To'lovlar", path: "/payments", icon: LuWallet },
    ],
  },
];

export const findPage = (pathname) => {
  const all = navSections.flatMap((section) => section.items);
  const match = all.find((item) =>
    item.end ? pathname === item.path : pathname.startsWith(item.path),
  );

  return match ?? { label: "Sahifa", icon: LuLayoutDashboard };
};
