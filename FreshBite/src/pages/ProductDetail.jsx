import { useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import React from "react";

export default function ProductDetail(){
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  if (!product) return <div className="pt-28 px-6">Product not found</div>;

  return (
    <div className="pt-28 max-w-site mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <img src={product.img} alt={product.name} className="w-full h-96 object-cover rounded-lg shadow" />
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-gray-600 mt-3">{product.desc}</p>
          <div className="mt-6 text-2xl font-extrabold">₹{product.price}</div>
          <div className="mt-6 flex gap-3">
            <button className="btn-grad px-6 py-3 rounded-lg" onClick={() => addToCart(product)}>Add to cart</button>
            <a className="px-6 py-3 rounded-lg border" href="#more">More info</a>
          </div>
        </div>
      </div>
    </div>
  );
}
