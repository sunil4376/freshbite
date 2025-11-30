import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import React from "react";

export default function CartPage(){
  const { items, subtotal, tax, delivery, total, updateQty, removeFromCart, clearCart } = useCart();
  const nav = useNavigate();

  return (
    <div className="pt-28 max-w-site mx-auto px-6">
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
      {items.length === 0 ? (
        <div className="glass p-8 text-center">
          <p className="mb-4">Your cart is empty.</p>
          <Link to="/" className="px-6 py-3 btn-grad rounded-full">Browse Menu</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-4 rounded-lg shadow">
            {items.map(it => (
              <div key={it.id} className="flex gap-4 items-center border-b py-4">
                <img src={it.img} className="w-24 h-20 object-cover rounded" alt="" />
                <div className="flex-1">
                  <div className="font-semibold">{it.name}</div>
                  <div className="text-sm text-gray-500">₹{it.price} x {it.qty} = ₹{it.price * it.qty}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <button className="px-2 py-1 border rounded" onClick={() => updateQty(it.id, it.qty - 1)}>-</button>
                    <div className="px-3">{it.qty}</div>
                    <button className="px-2 py-1 border rounded" onClick={() => updateQty(it.id, it.qty + 1)}>+</button>
                    <button className="ml-4 text-red-500" onClick={() => removeFromCart(it.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="glass p-6 rounded-lg">
            <h3 className="font-semibold text-lg">Order Summary</h3>
            <div className="mt-4">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal}</span></div>
              <div className="flex justify-between"><span>Tax (5%)</span><span>₹{tax}</span></div>
              <div className="flex justify-between"><span>Delivery</span><span>₹{delivery}</span></div>
              <hr className="my-3" />
              <div className="flex justify-between font-bold text-xl"><span>Total</span><span>₹{total}</span></div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <button className="btn-grad px-4 py-3 rounded-lg" onClick={() => nav("/checkout")}>Proceed to Checkout</button>
              <button className="px-4 py-3 rounded-lg border" onClick={() => clearCart()}>Clear Cart</button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
