import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  slug: string;
  base_price: string | number;
  is_available: boolean;
  images?: Array<{ image_url: string }>;
}

export default function ProductCatalog() {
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

  if (loading) return <div className="py-20 text-center">Loading...</div>;

  return (
    <main className="py-12 px-6">
      <h2 className="text-3xl font-bold text-black mb-8 text-center">Our Catalog</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <Link
            key={p.id}
            to={`/product/${p.id}`}
            className="group block border rounded-xl p-4 hover:shadow-md transition"
          >
            <div className="h-48 bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
              {p.images?.[0]?.image_url ? (
                <img src={p.images[0].image_url} alt={p.name} className="max-h-full max-w-full object-contain" />
              ) : (
                <span className="text-gray-400 text-sm">No Image</span>
              )}
            </div>
            <h3 className="font-semibold text-black">{p.name}</h3>
            <p className="text-gray-600 text-sm mb-2">₹{Number(p.base_price).toFixed(2)}</p>
            <span className={p.is_available ? "text-green-600 text-sm font-medium" : "text-gray-400 text-sm"}>
              {p.is_available ? "Available" : "Out of Stock"}
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
