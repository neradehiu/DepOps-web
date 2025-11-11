import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

// Auth
import Login from "./pages/auth/Login";

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserList from "./pages/admin/UserList";
import CreateUserForm from "./pages/admin/CreateUserForm";

// Company
import CompanyList from "./pages/company/CompanyList";
import CompanyForm from "./pages/company/CompanyForm";
import CompanyDetail from "./pages/company/CompanyDetail";

// Work
import WorkList from "./pages/work/WorkList";
import WorkForm from "./pages/work/WorkForm";
import WorkDetail from "./pages/work/WorkDetail";

// Chat
import ChatPage from "./pages/chat/ChatPage";
import PrivateChat from "./pages/chat/PrivateChat";

// Account
import Profile from "./pages/account/Profile";
import SearchAccount from "./pages/account/SearchAccount";

// Report
import ReportList from "./pages/report/ReportList";
import ReportForm from "./pages/report/ReportForm";

export default function Router() {
  return (
    <Routes>
      {/* Đăng nhập */}
      <Route path="/login" element={<Login />} />

      {/* Khu vực bảo vệ */}
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <div className="flex h-screen">
              <Sidebar />
              <div className="flex-1 flex flex-col">
                <Navbar />
                <main className="p-6 bg-gray-100 flex-1 overflow-auto">
                  <Routes>
                    <Route path="admin/dashboard" element={<AdminDashboard />} />
                    <Route path="admin/users" element={<UserList />} />
                    <Route path="admin/create-user" element={<CreateUserForm />} />

                    <Route path="company" element={<CompanyList />} />
                    <Route path="company/new" element={<CompanyForm />} />
                    <Route path="company/:id" element={<CompanyDetail />} />

                    <Route path="work" element={<WorkList />} />
                    <Route path="work/new" element={<WorkForm />} />
                    <Route path="work/:id" element={<WorkDetail />} />

                    <Route path="chat" element={<ChatPage />} />
                    <Route path="chat/:id" element={<PrivateChat />} />

                    <Route path="account/profile" element={<Profile />} />
                    <Route path="account/search" element={<SearchAccount />} />

                    <Route path="report" element={<ReportList />} />
                    <Route path="report/new" element={<ReportForm />} />
                  </Routes>
                </main>
              </div>
            </div>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
