import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import Attendances from "./pages/Attendances";
import Courses from "./pages/Courses";
import Dashboard from "./pages/Dashboard";
import Groups from "./pages/Groups";
import Leads from "./pages/Leads";
import Login from "./pages/Login";
import Payments from "./pages/Payments";
import Students from "./pages/Students";
import Teachers from "./pages/Teachers";
import { isAuthenticated } from "./utils/auth";

function ProtectedRoute() {
  return isAuthenticated() ? <Outlet /> : <Navigate to="/login" replace />;
}

function GuestRoute() {
  return isAuthenticated() ? <Navigate to="/" replace /> : <Outlet />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="courses" element={<Courses />} />
            <Route path="teachers" element={<Teachers />} />
            <Route path="groups" element={<Groups />} />
            <Route path="students" element={<Students />} />
            <Route path="leads" element={<Leads />} />
            <Route path="attendances" element={<Attendances />} />
            <Route path="payments" element={<Payments />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
