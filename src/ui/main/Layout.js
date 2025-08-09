import { Link, Outlet, useLocation } from "react-router-dom";

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-indigo-100">
      {/* Navbar */}
      <nav className="bg-indigo-700 text-white p-4 shadow">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tight">InternAPI</h1>

          <div className="space-x-4">
            <Link
              to="/"
              className={`px-4 py-2 rounded transition ${
                pathname === "/" ? "bg-indigo-900" : "hover:bg-indigo-800"
              }`}
            >
              📦 Products
            </Link>
            <Link
              to="/users"
              className={`px-4 py-2 rounded transition ${
                pathname === "/users" ? "bg-indigo-900" : "hover:bg-indigo-800"
              }`}
            >
              👤 Users
            </Link>
          </div>
        </div>
      </nav>

      {/* Main content outlet */}
      <main className="p-6 min-h-[calc(100vh-64px)] text-gray-900">
        <Outlet />
      </main>
    </div>
  );
}
