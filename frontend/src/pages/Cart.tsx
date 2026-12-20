import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface CartItem {
  productId: number;
  name: string;
  price: number;
  qty: number;
}

export default function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState<CartItem[]>(() => {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const removeItem = (index: number) => {
    const next = [...cart];
    next.splice(index, 1);
    setCart(next);
    localStorage.setItem("cart", JSON.stringify(next));
  };

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const res = await fetch("http://localhost:8000/api/v1/orders/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          customer_id: 1,
          delivery_address: "123 Street, Hyderabad, Telangana - 500001",
          delivery_time_slot: "10:00 AM - 12:00 PM",
          payment_method: "cash_on_delivery",
          total_amount: total,
          items: cart.map((item) => ({
            product_id: item.productId,
            product_name_snapshot: item.name,
            unit_price_snapshot: item.price,
            quantity: item.qty,
            total_price: item.price * item.qty,
          })),
        }),
      });
      if (res.ok) {
        localStorage.setItem("cart", "[]");
        navigate("/");
      } else {
        alert("Failed to place order");
      }
    } catch {
      alert("Error placing order");
    }
  };

  return (
    <main className="py-12 px-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-black mb-8">Shopping Cart</h2>
      {cart.length === 0 ? (
        <div className="text-center py-20 text-gray-600">
          <p>Your cart is empty.</p>
          <Link to="/catalog" className="mt-4 inline-block text-blue-600 hover:underline">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item, i) => (
            <div key={i} className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-4">
                <span className="font-medium">{item.name}</span>
                <span className="text-gray-500">× {item.qty}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-semibold">₹{(item.price * item.qty).toFixed(2)}</span>
                <button
                  onClick={() => removeItem(i)}
                  className="text-red-600 hover:underline text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="mt-8 flex justify-between items-center border-t pt-4">
            <span className="text-xl font-bold">Total</span>
            <span className="text-xl font-bold text-black">₹{total.toFixed(2)}</span>
          </div>
          <button
            onClick={placeOrder}
            className="mt-6 w-full px-6 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            Place Order
          </button>
        </div>
      )}
    </main>
  );
}
