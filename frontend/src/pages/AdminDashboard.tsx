import { Link, useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const stats = [
    { label: "Total Orders", value: "142", change: "+12%" },
    { label: "Revenue (₹)", value: "₹84,500", change: "+8%" },
    { label: "Pending Orders", value: "18", change: "+5%" },
    { label: "Customers", value: "64", change: "+3%" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <main className="py-8 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-black">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 transition"
        >
          Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white p-6 rounded-xl border shadow-sm">
            <p className="text-gray-500 text-sm">{s.label}</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-bold text-black">{s.value}</span>
              <span className="text-green-600 text-sm">{s.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <h3 className="font-bold text-black mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link
              to="/admin/products"
              className="block px-4 py-3 bg-bakery-pink text-black rounded-lg font-medium hover:bg-pink-200 transition"
            >
              Manage Products
            </Link>
            <Link
              to="/admin/orders"
              className="block px-4 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
            >
              Manage Orders
            </Link>
            <Link
              to="/admin/coupons"
              className="block px-4 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
            >
              Manage Coupons
            </Link>
            <Link
              to="/admin/expenses"
              className="block px-4 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
            >
              Manage Expenses
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <h3 className="font-bold text-black mb-4">Recent Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr>
                  <th className="text-left pb-2 text-gray-500">Order #</th>
                  <th className="text-left pb-2 text-gray-500">Customer</th>
                  <th className="text-left pb-2 text-gray-500">Status</th>
                  <th className="text-right pb-2 text-gray-500">Amount</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3].map((i) => (
                  <tr key={i} className="border-b last:border-0">
                    <td className="py-2 font-medium text-gray-700">LB100{i}</td>
                    <td className="py-2 text-gray-600">Customer {i}</td>
                    <td className="py-2">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                        Completed
                      </span>
                    </td>
                    <td className="py-2 text-right font-medium text-gray-900">
                      ₹{1000 + i * 100}.00
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
