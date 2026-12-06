import { Link, Outlet } from "react-router-dom";
import { LayoutDashboard, Package, Boxes, Bell } from "lucide-react";

function VendorLayout() {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-gray-900 text-white p-5">
        <h1 className="text-2xl font-bold mb-8">Dukaan Daar</h1>

        <nav className="flex flex-col gap-5">
          <Link to="/vendor/dashboard" className="flex gap-3">
            <LayoutDashboard /> Dashboard
          </Link>

          <Link to="/vendor/products" className="flex gap-3">
            <Package /> Products
          </Link>

          <Link to="/vendor/inventory" className="flex gap-3">
            <Boxes /> Inventory
          </Link>

          <Link to="/vendor/alerts" className="flex gap-3">
            <Bell /> Alerts
          </Link>
        </nav>
      </aside>

      <main className="flex-1 bg-gray-100 p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default VendorLayout;
