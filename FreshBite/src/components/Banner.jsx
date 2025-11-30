import React from "react";

export default function Banner(){
  return (
    <div className="max-w-site mx-auto px-6 py-12 rounded-b-3xl" style={{ backgroundImage: "linear-gradient(90deg,#ff7a00 0%, #ff2d2d 100%)" }}>
      <div className="max-w-4xl mx-auto text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold">FreshBite — Premium on your doorstep</h1>
        <p className="mt-3 text-lg opacity-90">Fast delivery • Top restaurants • Grocery essentials</p>
        <div className="mt-6 flex justify-center gap-3">
          <button className="btn-grad px-6 py-3 rounded-full font-semibold shadow">Order Now</button>
          <button className="px-6 py-3 rounded-full border border-white text-white bg-opacity-10">Explore</button>
        </div>
      </div>
    </div>
  );
}
