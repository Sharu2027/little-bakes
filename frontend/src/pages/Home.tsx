import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="py-12 px-6 text-center">
      <h1 className="text-4xl font-bold text-black mb-4">Welcome to Little Bakes</h1>
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        Freshly baked treats in Hyderabad, made with love and delivered to your doorstep.
      </p>
      <Link
        to="/catalog"
        className="inline-block px-6 py-3 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition"
      >
        Browse Catalog
      </Link>
    </main>
  );
}
