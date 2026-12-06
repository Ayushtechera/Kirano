
import {
  Package,
  Boxes,
  AlertTriangle,
  IndianRupee,
  Plus,
  ArrowUpRight,
} from "lucide-react";

import StatCard from "../../components/StatCard";

function Dashboard() {
  const stats = [
    {
      title: "Total Products",
      value: "248",
      description: "Products in your store",
      icon: Package,
    },
    {
      title: "Total Stock",
      value: "1,840",
      description: "Units available",
      icon: Boxes,
    },
    {
      title: "Low Stock",
      value: "12",
      description: "Products need restocking",
      icon: AlertTriangle,
    },
    {
      title: "Inventory Value",
      value: "₹1,25,000",
      description: "Current stock valuation",
      icon: IndianRupee,
    },
  ];

  const lowStockProducts = [
    { name: "Parle-G Biscuits", stock: 4, reorder: 20 },
    { name: "Amul Butter", stock: 3, reorder: 10 },
    { name: "Tata Salt", stock: 5, reorder: 15 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Dashboard
          </h1>
          <p className="text-gray-500 mt-1">
            Welcome back! Here's your store overview.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700">
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Low Stock Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold">
              Low Stock Products
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Products that need restocking
            </p>
          </div>

          <button className="text-blue-600 text-sm font-medium">
            View all <ArrowUpRight size={16} className="inline" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-sm text-gray-500 border-b">
                <th className="py-3">Product</th>
                <th className="py-3">Available Stock</th>
                <th className="py-3">Reorder Level</th>
                <th className="py-3">Status</th>
              </tr> 
            </thead>

            <tbody>
              {lowStockProducts.map((product) => (
                <tr key={product.name} className="border-b last:border-0">
                  <td className="py-4 font-medium">{product.name}</td>
                  <td className="py-4">{product.stock}</td>
                  <td className="py-4">{product.reorder}</td>
                  <td className="py-4">
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs">
                      Low Stock
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
