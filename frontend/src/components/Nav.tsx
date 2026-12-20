import { Link, useLocation } from "react-router-dom";

export default function Nav() {
  const location = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/catalog", label: "Catalog" },
    { to: "/cart", label: "Cart" },
    { to: "/login", label: "Login" },
    { to: "/register", label: "Register" },
    { to: "/admin", label: "Admin" },
  ];

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b bg-white shadow-sm">
      <Link to="/" className="text-xl font-bold text-black tracking-tight">
        Little Bakes
      </Link>
      <div className="flex gap-4">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`text-sm font-medium px-3 py-2 rounded-md transition ${
              location.pathname === l.to || location.pathname.startsWith(l.to + "/")
                ? "bg-bakery-pink text-black"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
