import React from "react";
import { ShoppingCart } from "lucide-react";
import { Link, Outlet } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <nav className="bg-orange-500 text-white font-mono shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo / Title */}
          <Link to="/" className="text-2xl font-extrabold tracking-wide hover:opacity-90 transition">
            E-Commerce Site
          </Link>

          {/* Cart Section */}
          <div className="flex items-center gap-2">
            <Link 
              to="/cart" 
              className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-orange-600 transition"
            >
              <ShoppingCart className="w-6 h-6" />
              <span className="hidden sm:inline">Cart</span>
            </Link>
          </div>
        </div>
      </nav>

      <Outlet />
    </>
  );
}
