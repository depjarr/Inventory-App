import React from "react";

const Navbar = ({ onLogout }) => {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md flex justify-between">
      <h1 className="text-lg font-bold">📦 Inventory App</h1>
      <button
        onClick={onLogout}
        className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
