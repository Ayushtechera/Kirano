import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import VendorLayout from "../layouts/VendorLayout";
import TabletLayout from "../layouts/TabletLayout";

import Dashboard from "../pages/vendor/Dashboard";
import Scanner from "../pages/tablet/Scanner";
import Login from "../pages/vendor/Login";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/vendor" element={<VendorLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
        </Route>
      </Route>

      <Route path="/tablet" element={<TabletLayout />}>
        <Route path="scanner" element={<Scanner />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;