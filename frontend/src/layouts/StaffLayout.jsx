
import { useState } from "react";
import {
  useLocation,
  useNavigate,
  Outlet,
} from "react-router-dom";

import Sidebar from "../components/shell/Sidebar";
import Header from "../components/shell/Header";
import Breadcrumb from "../components/shell/Breadcrumb";

import { staffNavigation } from "../data/navigation";

function StaffLayout({ user, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const activeItem =
    staffNavigation.find(
      (item) => item.path === location.pathname
    )?.name || "Dashboard";

  return (
    <div
      className={`app-shell ${
        sidebarCollapsed ? "sidebar-collapsed" : ""
      }`}
    >
      <Sidebar
        mode="staff"
        isOpen={menuOpen}
        collapsed={sidebarCollapsed}
        activeItem={activeItem}
        user={user}
        onNavigate={(item) => navigate(item.path)}
        onToggleCollapse={() =>
          setSidebarCollapsed((prev) => !prev)
        }
        onClose={() => setMenuOpen(false)}
      />

      {menuOpen && (
        <button
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <main className="main-area">
        <Header
          userName={user?.name || "Aman Shukla"}
          userRole={user?.role || "Administrator"}
          onSearch={setSearchQuery}
          onMenuClick={() => setMenuOpen(true)}
          onLogout={onLogout}
        />

        <section className="page-content">
          <Breadcrumb
            items={["Buyer Workspace", activeItem]}
          />

          <Outlet context={{ searchQuery }} />
        </section>
      </main>
    </div>
  );
}

export default StaffLayout;
