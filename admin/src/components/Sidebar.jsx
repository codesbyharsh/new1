import { Menu, X } from "lucide-react";

export default function Sidebar({ activePage, setActivePage, isOpen, setIsOpen }) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "addProduct", label: "Add Product" },
    { id: "products", label: "Product List" },
  ];

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-full md:h-screen bg-blue-200 shadow-md w-64 transform transition-transform duration-300 z-30
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        {/* Close button (mobile only) */}
        <div className="flex items-center justify-between md:justify-center border-b p-3">
          <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        {/* Menu items */}
        <nav className="p-4 flex flex-col gap-2 h-[calc(100%-60px)]">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActivePage(item.id);
                setIsOpen(false);
              }}
              className={`p-2 rounded-md text-left font-medium transition ${
                activePage === item.id
                  ? "bg-blue-600 text-white"
                  : "hover:bg-blue-100 text-gray-700"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Overlay when sidebar open on mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 md:hidden z-20"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
}
