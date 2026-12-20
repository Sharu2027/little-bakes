import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  base_price: string | number;
  discount_price?: string | number | null;
  stock_quantity: number;
  is_available: boolean;
  is_eggless: boolean;
  preparation_time_minutes: number;
  images?: Array<{ image_url: string; is_primary: boolean }>;
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    fetch(`http://localhost:8000/api/v1/products/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="py-20 text-center">Loading product...</div>;
  if (!product) return <div className="py-20 text-center">Product not found</div>;

  const price = product.discount_price ?? product.base_price;

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({ productId: product.id, name: product.name, price, qty });
    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };

  return (
    <main className="py-12 px-6 max-w-5xl mx-auto">
      <Link to="/catalog" className="text-sm text-gray-600 mb-4 inline-block">
        ← Back to Catalog
      </Link>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <div className="h-80 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
          {product.images?.[0]?.image_url ? (
            <img src={product.images[0].image_url} alt={product.name} className="max-h-full max-w-full object-contain" />
          ) : (
            <span className="text-gray-400 text-sm">No Image</span>
          )}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-black">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-xl font-bold mb-2">
            ₹{Number(price).toFixed(2)}
            {product.discount_price && (
              <span className="text-gray-400 text-sm ml-2 line-through">
                ₹{Number(product.base_price).toFixed(2)}
              </span>
            )}
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Stock: {product.stock_quantity} | Prep time: {product.preparation_time_minutes} min
            {product.is_eggless ? " | Eggless" : ""}
          </p>
          <div className="flex items-center gap-4 mb-6">
            <label className="text-sm font-medium">Qty</label>
            <input
              type="number"
              min="1"
              max={product.stock_quantity}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Math.min(product.stock_quantity, Number(e.target.value) || 1)))}
              className="w-20 border rounded px-2 py-1 text-center"
            />
          </div>
          <button
            onClick={addToCart}
            disabled={!product.is_available || product.stock_quantity === 0}
            className="px-6 py-3 bg-black text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}
