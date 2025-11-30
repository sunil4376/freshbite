import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FiSearch } from "react-icons/fi";

export default function Navbar(){
  const { items } = useCart();
  const qty = items.reduce((s, it) => s + it.qty, 0);
  const nav = useNavigate();

  return (
    <header className="w-full fixed top-0 z-40">
      <div className="max-w-site mx-auto px-6 py-4 flex items-center gap-6">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => nav("/")}>
          <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-linear-to-br from-[#ff7a00] to-[#ff2d2d] text-white font-bold">FB</div>
          <div>
            <div className="text-lg font-bold text-[#ff2d2d]">FreshBite</div>
            <div className="text-sm text-gray-600">Premium Delivery</div>
          </div>
        </div>

        <div className="flex-1 flex items-center">
          <div className="w-full max-w-2xl relative">
            <input className="w-full rounded-full py-3 pl-12 pr-4 shadow-sm" placeholder="Search restaurants, dishes or groceries..." />
            <div className="absolute left-4 top-3 text-gray-400"><FiSearch /></div>
          </div>
        </div>

        <nav className="flex items-center gap-4">
          <Link to="/cart" className="relative">
            <button className="px-4 py-2 rounded-lg border border-[#ff7a00] btn-grad">Cart</button>
            {qty > 0 && <span className="absolute -top-2 -right-2 bg-white text-[#ff2d2d] rounded-full w-6 h-6 flex items-center justify-center text-sm shadow">{qty}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}
