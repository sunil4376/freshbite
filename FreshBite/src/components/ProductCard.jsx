import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import React from "react";

export default function ProductCard({ product }){
  const { addToCart } = useCart();
  return (
    <div className="glass overflow-hidden">
      <Link to={`/product/${product.id}`}>
        <img src={product.img} alt={product.name} className="w-full h-44 object-cover" />
      </Link>
      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-sm text-gray-500 mt-1">{product.desc}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="text-xl font-bold">₹{product.price}</div>
          <div className="flex gap-3">
            <button className="px-3 py-2 rounded-lg border" onClick={() => addToCart(product)}>Add</button>
            <Link to={`/product/${product.id}`} className="px-3 py-2 rounded-lg border">View</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
