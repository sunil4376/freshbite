import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import React from "react";

export default function Checkout(){
  const { total, clearCart } = useCart();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const nav = useNavigate();

  function placeOrder(e){
    e.preventDefault();
    // demo: here you would call backend
    alert(`Order placed! ₹${total}\nName: ${name}\nAddress: ${address}`);
    clearCart();
    nav("/");
  }

  return (
    <div className="pt-28 max-w-site mx-auto px-6">
      <h2 className="text-3xl font-bold mb-6">Checkout</h2>
      <form onSubmit={placeOrder} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-2">Name</label>
          <input required value={name} onChange={e=>setName(e.target.value)} className="w-full p-3 rounded border" />
        </div>
        <div>
          <label className="block mb-2">Phone</label>
          <input required className="w-full p-3 rounded border" />
        </div>
        <div className="md:col-span-2">
          <label className="block mb-2">Address</label>
          <textarea required value={address} onChange={e=>setAddress(e.target.value)} className="w-full p-3 rounded border h-28"></textarea>
        </div>

        <div className="md:col-span-2 glass p-4 rounded flex justify-between items-center">
          <div>
            <div className="text-sm text-gray-600">Payable</div>
            <div className="text-2xl font-bold">₹{total}</div>
          </div>
          <button type="submit" className="btn-grad px-6 py-3 rounded-lg">Place Order</button>
        </div>
      </form>
    </div>
  );
}
