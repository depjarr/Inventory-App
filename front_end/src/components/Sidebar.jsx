import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="bg-gray-800 text-white w-64 min-h-screen p-5">
      <h2 className="text-xl font-bold mb-8">Menu</h2>
      <ul className="space-y-4">
        <li>
          <Link to="/" className="hover:text-blue-400">Dashboard</Link>
        </li>
        <li>
          <Link to="/categories" className="hover:text-blue-400">Categories</Link>
        </li>
        <li>
          <Link to="/products" className="hover:text-blue-400">Products</Link>
        </li>
        <li>
          <Link to="/reports" className="hover:text-blue-400">Reports</Link>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
