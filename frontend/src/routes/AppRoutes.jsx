
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import StaffLayout from "../layouts/StaffLayout";
import VendorLayout from "../layouts/VendorLayout";

import StaffDashboard from "../pages/staff/StaffDashboard";
import VendorDashboard from "../pages/vendor/VendorDashboard";

import LoginPage from "../pages/auth/LoginPage";
import ProtectedRoute from "../app/ProtectedRoute";
import { useAuth } from "../app/AuthContext";

import {
  staffNavigation,
  vendorNavigation,
} from "../data/navigation";


function ModulePlaceholder({ title, workspace }) {
  return (
    <>
      <div className="welcome-row">
        <div>
          <div className="eyebrow">
            {workspace.toUpperCase()} / MODULE
          </div>

          <h1>{title}</h1>

          <p>
            Manage and monitor {title.toLowerCase()} from this workspace.
          </p>
        </div>
      </div>

      <div className="panel module-placeholder">
        <h2>{title}</h2>

        <p>
          This module will be developed according to its business
          requirements, screens and workflows.
        </p>

        <span>Prototype stage · Development pending</span>
      </div>
    </>
  );
}


// Default redirect after authentication restoration
function DefaultRedirect() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="auth-loading">
        Restoring your session...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login/staff" replace />;
  }

  return (
    <Navigate
      to={
        user.account_type === "VENDOR"
          ? "/vendor/dashboard"
          : "/app/dashboard"
      }
      replace
    />
  );
}


function AppRoutes() {
  const { user, logout } = useAuth();

  const displayUser = {
    name:
      [user?.first_name, user?.last_name]
        .filter(Boolean)
        .join(" ") || user?.email || "User",

    role:
      user?.account_type === "STAFF"
        ? "Administrator"
        : "Vendor Administrator",
  };

  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication Pages */}
        <Route
          path="/login/staff"
          element={<LoginPage accountType="STAFF" />}
        />

        <Route
          path="/login/vendor"
          element={<LoginPage accountType="VENDOR" />}
        />


        {/* Staff Workspace */}
        <Route
          path="/app"
          element={
            <ProtectedRoute requiredAccountType="STAFF">
              <StaffLayout
                user={displayUser}
                onLogout={logout}
              />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          {staffNavigation.map((item) => {
            const pagePath = item.path.replace("/app/", "");

            return (
              <Route
                key={item.path}
                path={pagePath}
                element={
                  pagePath === "dashboard" ? (
                    <StaffDashboard />
                  ) : (
                    <ModulePlaceholder
                      title={item.name}
                      workspace="Buyer Workspace"
                    />
                  )
                }
              />
            );
          })}
        </Route>


        {/* Vendor Workspace */}
        <Route
          path="/vendor"
          element={
            <ProtectedRoute requiredAccountType="VENDOR">
              <VendorLayout
                user={displayUser}
                onLogout={logout}
              />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          {vendorNavigation.map((item) => {
            const pagePath = item.path.replace("/vendor/", "");

            return (
              <Route
                key={item.path}
                path={pagePath}
                element={
                  pagePath === "dashboard" ? (
                    <VendorDashboard />
                  ) : (
                    <ModulePlaceholder
                      title={item.name}
                      workspace="Vendor Workspace"
                    />
                  )
                }
              />
            );
          })}
        </Route>


        {/* Default Route */}
        <Route
          path="/"
          element={<DefaultRedirect />}
        />

        {/* Unknown Routes */}
        <Route
          path="*"
          element={<DefaultRedirect />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
