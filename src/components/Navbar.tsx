"use client";
import Link from "next/link";
import { useState } from "react";

const topLinks = ["Home", "Shop All", "New Arrivals", "Trending Now", "Blogs", "Contact"];
const categories = [
  "Shop By Category", "Baby Beds", "Bassinets", "Cribs", "Co-Sleepers",
  "Accessories", "Mattresses", "Bedding Sets", "Safety Rails", "Shop By Price",
];

export default function Navbar() {
  const [wishlist] = useState(3);
  const [cart] = useState(2);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top bar */}
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Top nav links */}
          <nav className="flex gap-6 text-sm text-gray-600">
            {topLinks.map((l) => (
              <Link key={l} href="#" className="hover:text-pink-500 transition-colors font-medium">
                {l}
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center shadow-md">
              <span className="text-white text-xl">🛏</span>
            </div>
          </Link>

          {/* Icons */}
          <div className="flex items-center gap-5 text-gray-500">
            <button className="hover:text-pink-500 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="hover:text-pink-500 transition-colors relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
              </svg>
              {wishlist > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-pink-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlist}
                </span>
              )}
            </button>
            <button className="hover:text-pink-500 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
            <button className="hover:text-pink-500 transition-colors relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cart > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-pink-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cart}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Category bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-11 flex items-center gap-6 overflow-x-auto scrollbar-hide">
          {categories.map((cat, i) => (
            <Link
              key={cat}
              href="#products"
              className={`text-xs font-medium whitespace-nowrap transition-colors ${
                i === 0
                  ? "text-pink-500 font-semibold"
                  : "text-gray-600 hover:text-pink-500"
              }`}
            >
              {cat}
              {cat === "New Arrivals" && (
                <span className="ml-1 bg-pink-500 text-white text-[9px] px-1.5 py-0.5 rounded-full">
                  NEW
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
