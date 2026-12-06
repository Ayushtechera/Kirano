
import { Link, Outlet } from "react-router-dom";

function TabletLayout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gray-900 text-white p-5 flex justify-between">
        <h1 className="text-xl font-bold">Dukaan Daar Scanner</h1>

        <Link to="/tablet/scanner">Scanner</Link>
      </header>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default TabletLayout; 
