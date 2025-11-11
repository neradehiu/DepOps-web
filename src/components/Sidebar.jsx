import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded hover:bg-gray-100 ${
      isActive ? "bg-gray-200 font-semibold" : ""
    }`;

  return (
    <aside className="w-60 bg-gray-50 h-screen p-4 border-r">
      <nav className="space-y-2">
        <NavLink to="/admin/dashboard" className={linkClass}>
          📊 Dashboard
        </NavLink>
        <NavLink to="/admin/users" className={linkClass}>
          👥 Quản lý người dùng
        </NavLink>
        <NavLink to="/company" className={linkClass}>
          🏢 Công ty
        </NavLink>
        <NavLink to="/work" className={linkClass}>
          💼 Công việc
        </NavLink>
        <NavLink to="/chat" className={linkClass}>
          💬 Trò chuyện
        </NavLink>
        <NavLink to="/report" className={linkClass}>
          📄 Báo cáo
        </NavLink>
        <NavLink to="/account/profile" className={linkClass}>
          👤 Tài khoản
        </NavLink>
      </nav>
    </aside>
  );
}
