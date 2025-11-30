import React from "react";

export default function Footer() {
  return (
    <footer className="bg-linear-to-r from-[#fff7f2] to-[#fff1f1] border-t mt-8 pt-12 pb-6">
      <div className="max-w-site mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* ---- Company ---- */}
        <div>
          <h3 className="font-extrabold text-lg mb-4 text-gray-800">FreshBite</h3>
          <p className="text-gray-600 leading-relaxed text-sm">
            Premium food & grocery delivery at your doorstep. 
            Experience taste, freshness and lightning-fast delivery every day!
          </p>
        </div>

        {/* ---- Quick Links ---- */}
        <div>
          <h3 className="font-semibold text-md mb-4 text-gray-800">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="hover:text-black cursor-pointer">Home</li>
            <li className="hover:text-black cursor-pointer">Cart</li>
            <li className="hover:text-black cursor-pointer">Checkout</li>
            <li className="hover:text-black cursor-pointer">Offers</li>
          </ul>
        </div>

        {/* ---- Support ---- */}
        <div>
          <h3 className="font-semibold text-md mb-4 text-gray-800">Support</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="hover:text-black cursor-pointer">Help Center</li>
            <li className="hover:text-black cursor-pointer">Payments</li>
            <li className="hover:text-black cursor-pointer">Cancellation</li>
            <li className="hover:text-black cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* ---- Contact / Social ---- */}
        <div>
          <h3 className="font-semibold text-md mb-4 text-gray-800">Contact</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Email: support@freshbite.com</li>
            <li>Phone: +91 9725591770</li>
            <li>Address: Mumbai, India</li>
          </ul>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4 justify-start">
            <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow hover:scale-110 transition cursor-pointer">🌐</span>
            <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow hover:scale-110 transition cursor-pointer">📘</span>
            <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow hover:scale-110 transition cursor-pointer">📸</span>
            <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow hover:scale-110 transition cursor-pointer">▶️</span>
          </div>
        </div>
      </div>

      {/* bottom small line */}
      <div className="border-t mt-10 pt-4 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} FreshBite • Premium Food & Grocery Delivery • All Rights Reserved
      </div>
    </footer>
  );
}
