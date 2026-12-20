import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  slug: string;
  base_price: string | number;
  stock_quantity: number;
  is_available: boolean;
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/api/v1/products/")
      .then((r) => r.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const toggleAvailability = async (id: number, current: boolean) => {
    try {
      await fetch(`http://localhost:8000/api/v1/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_available: !current }),
      });
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, is_available: !current } : p))
      );
    } catch {
      alert("Failed to update product");
    }
  };

  if (loading) return <div className="py-20 text-center">Loading products...</div>;

  return (
    <main className="py-8 px-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-black">Products</h1>
        <Link to="/admin/products/new" className="px-4 py-2 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition">
          Add Product
        </Link>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-600">Name</th>
              <th className="px-4 py-3 font-medium text-gray-600">Price</th>
              <th className="px-4 py-3 font-medium text-gray-600">Stock</th>
              <th className="px-4 py-3 font-medium text-gray-600">Status</th>
              <th className="px-4 py-3 font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50 last:border-0 border-b">
                <td className="px-4 py-3 font-medium text-gray-800">{p.name}</td>
                <td className="px-4 py-3 text-gray-600">₹{Number(p.base_price).toFixed(2)}</td>
                <td className="px-4 py-3 text-gray-600">{p.stock_quantity}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    p.is_available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                  }`}>
                    {p.is_available ? "Available" : "Out of Stock"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => toggleAvailability(p.id, p.is_available)}
                    className="text-sm text-pink-600 hover:underline"
                  >
                    Mark {p.is_available ? "Unavailable" : "Available"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
