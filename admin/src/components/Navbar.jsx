import { Menu } from "lucide-react";

export default function Navbar({ setSidebarOpen }) {
  return (
    <header className="bg-blue-200 shadow flex items-center justify-between px-4 py-4 md:px-6">
      {/* Hamburger menu only for mobile */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="md:hidden text-gray-600"
      >
        <Menu size={26} />
      </button>

      <h2 className="text-lg md:text-2xl font-semibold text-gray-800">
        E-Commerce Admin
      </h2>

      <p className="text-gray-600 font-medium">Admin</p>
    </header>
  );
}
