import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    label: "Cribs",
    emoji: "🛏️",
    color: "bg-pink-50",
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=200&q=70",
  },
  {
    label: "Bassinets",
    emoji: "🌙",
    color: "bg-sky-100",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&q=70",
  },
  {
    label: "Co-Sleepers",
    emoji: "💤",
    color: "bg-mint-100",
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=200&q=70",
  },
  {
    label: "Mattresses",
    emoji: "☁️",
    color: "bg-lemon-100",
    image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=200&q=70",
  },
  {
    label: "Bedding",
    emoji: "🌸",
    color: "bg-lavender-100",
    image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=200&q=70",
  },
  {
    label: "Safety Rails",
    emoji: "🛡️",
    color: "bg-peach-100",
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=200&q=70",
  },
];

export default function CategoryStrip() {
  return (
    <section className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-4 overflow-x-auto pb-2">
          {categories.map((cat, i) => (
            <Link
              href="#products"
              key={cat.label}
              className={`flex-shrink-0 ${cat.color} rounded-3xl px-6 py-4 flex flex-col items-center gap-3 hover:shadow-card transition-all hover:-translate-y-1 min-w-[110px] animate-fade-up`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="w-14 h-14 rounded-2xl overflow-hidden relative bg-white/70">
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-sm font-semibold text-stone-700 text-center leading-tight">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
