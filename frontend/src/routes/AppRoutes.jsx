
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

import {
  staffNavigation,
  vendorNavigation,
} from "../data/navigation";

const staffUser = {
  name: "Aman Shukla",
  role: "Administrator",
};

const vendorUser = {
  name: "Vendor User",
  role: "Vendor Administrator",
};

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

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Buyer / Internal Staff Workspace */}
        <Route
          path="/app"
          element={<StaffLayout user={staffUser} />}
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
          element={<VendorLayout user={vendorUser} />}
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

        {/* Default and unknown routes */}
        <Route
          path="/"
          element={<Navigate to="/app/dashboard" replace />}
        />

        <Route
          path="*"
          element={<Navigate to="/app/dashboard" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
