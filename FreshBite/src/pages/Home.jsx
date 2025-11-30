import products from "../data/products";
import ProductCard from "../components/ProductCard";
import Banner from "../components/Banner";
import React from "react";

export default function Home(){
  return (
    <div className="pt-28">
      <Banner />

      {/* ===== Top Categories ===== */}
      <section className="max-w-site mx-auto px-6 py-12">
        <h2 className="text-3xl font-extrabold text-center mb-8">Top Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
          {["Burger", "Pizza", "Sushi", "Healthy Meals", "Desserts"].map((item, index) => (
            <div
              key={index}
              className="bg-white border shadow-md rounded-xl p-6 text-center font-semibold hover:scale-105 cursor-pointer transition"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* ===== Popular Deals ===== */}
      <section className="bg-linear-to-r from-orange-500 to-red-600 py-12 text-white mt-8">
        <div className="max-w-site mx-auto px-6">
          <h2 className="text-3xl font-extrabold mb-6">🔥 Popular Deals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              "Buy 1 Get 1 Free on Pizza",
              "₹299 Meals Combo",
              "Flat 40% Off Sushi",
            ].map((offer, index) => (
              <div
                key={index}
                className="bg-white text-black rounded-xl p-5 shadow-lg hover:scale-105 cursor-pointer transition font-semibold"
              >
                {offer}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Products List ===== */}
      <section className="max-w-site mx-auto px-6 py-10">
        <h2 className="text-3xl font-extrabold hero-title text-center mb-8">
          Discover premium flavours near you
        </h2>
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* ===== Featured Chefs ===== */}
      <section className="max-w-site mx-auto px-6 py-14">
        <h2 className="text-3xl font-extrabold mb-8 text-center">👨‍🍳 Our Featured Chefs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { name: "Mario Rossi", specialty: "Italian Pizza Master" },
            { name: "Hiro Tanaka", specialty: "Japanese Sushi Expert" },
            { name: "Mamta Gurjar", specialty: "Indian Food Specialist" },
          ].map((chef, index) => (
            <div
              key={index}
              className="shadow-lg bg-white p-6 rounded-xl hover:-translate-y-1 transition"
            >
              <h3 className="text-xl font-bold">{chef.name}</h3>
              <p className="text-gray-600 mt-1">{chef.specialty}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== How It Works ===== */}
      <section className="bg-gray-100 py-14">
        <div className="max-w-site mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold mb-10">🛵 How It Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "Choose Your Food",
              "Add to Cart",
              "Track in Real-Time",
              "Super Fast Delivery",
            ].map((step, index) => (
              <div
                key={index}
                className="bg-white shadow p-6 rounded-xl font-semibold hover:scale-105 transition"
              >
                {step}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Customer Reviews ===== */}
      <section className="max-w-site mx-auto px-6 py-14">
        <h2 className="text-3xl font-extrabold mb-8 text-center">⭐ Customer Reviews</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { name: "Arjun", review: "Fast delivery & amazing taste!" },
            { name: "Aisha", review: "Best pizza, highly recommended!" },
            { name: "John", review: "Sushi was absolutely fresh!" },
          ].map((item, index) => (
            <div key={index} className="p-6 shadow-lg bg-white rounded-xl">
              <h3 className="text-xl font-bold">{item.name}</h3>
              <p className="mt-2 text-gray-700">“{item.review}”</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
