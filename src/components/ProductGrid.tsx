"use client";
import Image from "next/image";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Cloud Nine Convertible Crib",
    price: 24999,
    originalPrice: 32000,
    rating: 4.9,
    reviews: 2341,
    badge: "Bestseller",
    badgeColor: "bg-pink-500",
    image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&q=80",
    tag: "3-in-1",
    inStock: true,
  },
  {
    id: 2,
    name: "Moonbeam Bassinet",
    price: 18999,
    originalPrice: 24000,
    rating: 4.8,
    reviews: 1205,
    badge: "New",
    badgeColor: "bg-mint-300",
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80",
    tag: "Portable",
    inStock: true,
  },
  {
    id: 3,
    name: "Dreamy Canopy Crib",
    price: 35999,
    originalPrice: 44000,
    rating: 4.9,
    reviews: 876,
    badge: "Premium",
    badgeColor: "bg-lavender-300",
    image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&q=80",
    tag: "Luxury",
    inStock: true,
  },
  {
    id: 4,
    name: "Cozy Co-Sleeper Bedside",
    price: 16499,
    originalPrice: 20000,
    rating: 4.7,
    reviews: 983,
    badge: "Popular",
    badgeColor: "bg-sky-300",
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&q=80",
    tag: "Bedside",
    inStock: true,
  },
  {
    id: 5,
    name: "Garden Rocking Crib",
    price: 21999,
    originalPrice: 27000,
    rating: 4.8,
    reviews: 654,
    badge: "",
    badgeColor: "",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80",
    tag: "Natural Wood",
    inStock: true,
  },
  {
    id: 6,
    name: "Mini Portable Crib",
    price: 13999,
    originalPrice: 17000,
    rating: 4.6,
    reviews: 432,
    badge: "Value Pick",
    badgeColor: "bg-lemon-200 text-stone-700",
    image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&q=80",
    tag: "Travel Friendly",
    inStock: false,
  },
  {
    id: 7,
    name: "Toddler Transition Bed",
    price: 28999,
    originalPrice: 35000,
    rating: 4.7,
    reviews: 765,
    badge: "Trending",
    badgeColor: "bg-peach-300",
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80",
    tag: "Grows with Baby",
    inStock: true,
  },
  {
    id: 8,
    name: "Royal Canopy Bed",
    price: 42999,
    originalPrice: 54000,
    rating: 5.0,
    reviews: 234,
    badge: "Luxury",
    badgeColor: "bg-pink-500",
    image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&q=80",
    tag: "Full Canopy",
    inStock: true,
  },
];

const sortOptions = ["Recommended", "Price: Low to High", "Price: High to Low", "Newest", "Top Rated"];

export default function ProductGrid() {
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState("Recommended");
  const [filterInStock, setFilterInStock] = useState(false);
  const [priceRange, setPriceRange] = useState(60000);
  const [view, setView] = useState<"grid" | "list">("grid");

  const toggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filtered = products
    .filter((p) => !filterInStock || p.inStock)
    .filter((p) => p.price <= priceRange)
    .sort((a, b) => {
      if (sortBy === "Price: Low to High") return a.price - b.price;
      if (sortBy === "Price: High to Low") return b.price - a.price;
      if (sortBy === "Top Rated") return b.rating - a.rating;
      return 0;
    });

  return (
    <section id="products" className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-3xl p-6 shadow-soft sticky top-32">
              <h3 className="text-lg font-bold text-stone-800 mb-6">Filters</h3>

              {/* Availability */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-stone-700">Availability</span>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                </div>
                <label className="flex items-center gap-2 cursor-pointer mb-2">
                  <input
                    type="checkbox"
                    checked={filterInStock}
                    onChange={(e) => setFilterInStock(e.target.checked)}
                    className="w-4 h-4 accent-pink-500 rounded"
                  />
                  <span className="text-sm text-stone-600">In stock</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!filterInStock}
                    onChange={(e) => setFilterInStock(!e.target.checked)}
                    className="w-4 h-4 accent-pink-500 rounded"
                  />
                  <span className="text-sm text-stone-600">Out of stock</span>
                </label>
              </div>

              <div className="border-t border-gray-100 mb-6" />

              {/* Price Range */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-stone-700">Price Range</span>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                </div>
                <div className="flex justify-between text-sm text-stone-500 mb-2">
                  <span>₹0</span>
                  <span>₹{priceRange.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={60000}
                  step={1000}
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-pink-500"
                />
              </div>

              <div className="border-t border-gray-100 mb-6" />

              {/* Type */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-stone-700">Bed Type</span>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                </div>
                {["Cribs", "Bassinets", "Co-Sleepers", "Toddler Beds", "Canopy Beds"].map((t) => (
                  <label key={t} className="flex items-center gap-2 cursor-pointer mb-2">
                    <input type="checkbox" className="w-4 h-4 accent-pink-500 rounded" />
                    <span className="text-sm text-stone-600">{t}</span>
                  </label>
                ))}
              </div>

              <button className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-full font-semibold text-sm transition-all">
                Apply Filters
              </button>
            </div>
          </aside>

          {/* Product Area */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm text-stone-500">
                <span className="font-bold text-stone-800">{filtered.length} items</span> found
              </span>
              <div className="flex items-center gap-4">
                {/* Sort */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-stone-500 hidden sm:block">Sort</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-sm border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:border-pink-400 bg-white"
                  >
                    {sortOptions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                {/* View toggle */}
                <div className="flex border border-gray-200 rounded-full overflow-hidden">
                  <button
                    onClick={() => setView("grid")}
                    className={`p-2 transition-colors ${view === "grid" ? "bg-pink-500 text-white" : "bg-white text-gray-400 hover:text-gray-600"}`}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <rect x="3" y="3" width="7" height="7" rx="1"/>
                      <rect x="14" y="3" width="7" height="7" rx="1"/>
                      <rect x="3" y="14" width="7" height="7" rx="1"/>
                      <rect x="14" y="14" width="7" height="7" rx="1"/>
                    </svg>
                  </button>
                  <button
                    onClick={() => setView("list")}
                    className={`p-2 transition-colors ${view === "list" ? "bg-pink-500 text-white" : "bg-white text-gray-400 hover:text-gray-600"}`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Grid */}
            <div className={view === "grid"
              ? "grid grid-cols-2 lg:grid-cols-3 gap-5"
              : "flex flex-col gap-4"
            }>
              {filtered.map((product, i) => (
                <div
                  key={product.id}
                  className={`product-card bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-hover transition-all hover:-translate-y-1 animate-fade-up ${
                    view === "list" ? "flex gap-6" : ""
                  }`}
                  style={{ animationDelay: `${i * 0.07}s` }}
                >
                  {/* Image */}
                  <div className={`relative overflow-hidden bg-gray-50 ${
                    view === "list" ? "w-48 h-48 flex-shrink-0 rounded-3xl" : "aspect-square"
                  }`}>
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover product-img"
                    />
                    {/* Badge */}
                    {product.badge && (
                      <span className={`absolute top-3 left-3 ${product.badgeColor} text-white text-xs font-bold px-2.5 py-1 rounded-full`}>
                        {product.badge}
                      </span>
                    )}
                    {/* Not in stock */}
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                        <span className="bg-gray-800 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                          Out of Stock
                        </span>
                      </div>
                    )}
                    {/* Wishlist */}
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-soft hover:scale-110 transition-all"
                    >
                      <svg
                        className={`w-4 h-4 transition-colors ${wishlist.includes(product.id) ? "fill-pink-500 text-pink-500" : "fill-none text-gray-400"}`}
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
                      </svg>
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-4 flex flex-col flex-1">
                    <span className="text-xs font-medium text-pink-500 bg-pink-50 px-2 py-0.5 rounded-full inline-block mb-2 w-fit">
                      {product.tag}
                    </span>
                    <h3 className="font-semibold text-stone-800 leading-snug mb-1 text-sm">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 mb-3">
                      <span className="text-yellow-400 text-xs">★</span>
                      <span className="text-xs font-bold text-stone-700">{product.rating}</span>
                      <span className="text-xs text-stone-400">({product.reviews.toLocaleString()})</span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-lg font-bold text-stone-900">
                        ₹{product.price.toLocaleString()}
                      </span>
                      <span className="text-sm text-stone-400 line-through">
                        ₹{product.originalPrice.toLocaleString()}
                      </span>
                      <span className="text-xs font-semibold text-green-600">
                        {Math.round((1 - product.price / product.originalPrice) * 100)}% off
                      </span>
                    </div>
                    <button
                      disabled={!product.inStock}
                      className={`mt-auto w-full py-2.5 rounded-full text-sm font-semibold transition-all ${
                        product.inStock
                          ? "bg-pink-500 hover:bg-pink-600 text-white hover:shadow-lg"
                          : "bg-gray-100 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      {product.inStock ? "Add to Cart" : "Notify Me"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
