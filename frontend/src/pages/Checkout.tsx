import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

interface CartItem {
  productId: number;
  name: string;
  price: number;
  qty: number;
}

export default function Checkout() {
  const navigate = useNavigate();
  const [address, setAddress] = useState("");
  const [timeSlot, setTimeSlot] = useState("10:00 AM - 12:00 PM");

  const cart: CartItem[] = JSON.parse(localStorage.getItem("cart") || "[]");
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const placeOrder = async () => {
    if (!address) {
      alert("Please enter a delivery address");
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
          delivery_address: address,
          delivery_time_slot: timeSlot,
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
    <main className="py-12 px-6 max-w-lg mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-sm border">
        <h2 className="text-2xl font-bold text-black mb-6">Checkout</h2>
        <div className="mb-6">
          <h3 className="font-semibold text-black mb-2">Order Summary</h3>
          <ul className="space-y-2">
            {cart.map((item) => (
              <li key={item.productId} className="flex justify-between text-sm">
                <span>{item.name} × {item.qty}</span>
                <span>₹{(item.price * item.qty).toFixed(2)}</span>
              </li>
            ))}
            <li className="flex justify-between font-bold pt-2 border-t">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Delivery Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g., 123 Street, Hyderabad, Telangana - 500001"
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Delivery Time Slot
            </label>
            <select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
              <option value="12:00 PM - 2:00 PM">12:00 PM - 2:00 PM</option>
              <option value="2:00 PM - 4:00 PM">2:00 PM - 4:00 PM</option>
              <option value="4:00 PM - 6:00 PM">4:00 PM - 6:00 PM</option>
            </select>
          </div>
          <div className="text-sm text-gray-500">
            Payment: Cash on Delivery
          </div>
        </div>
        <button
          onClick={placeOrder}
          disabled={cart.length === 0}
          className="mt-6 w-full px-6 py-3 bg-black text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition"
        >
          Place Order
        </button>
        <p className="mt-4 text-center text-sm text-gray-600">
          Or <Link to="/" className="text-pink-600 hover:underline">continue shopping</Link>
        </p>
      </div>
    </main>
  );
}
