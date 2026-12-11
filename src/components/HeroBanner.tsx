import Image from "next/image";
import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-peach-50 via-pink-50 to-peach-100 min-h-[480px] flex items-center">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-mint-100 blob opacity-50 -translate-x-16 -translate-y-16" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-peach-100 blob opacity-60 translate-x-20 translate-y-20" />
      <div className="absolute top-8 right-1/3 w-16 h-16 bg-lemon-200 rounded-full opacity-70 animate-float" />
      <div className="absolute bottom-10 left-1/4 w-10 h-10 bg-pink-200 rounded-full opacity-60 animate-float delay-300" />
      <div className="absolute top-1/2 right-1/4 w-8 h-8 bg-mint-200 rounded-full opacity-50 animate-float delay-500" />

      {/* Leaf decorations */}
      <div className="absolute left-0 bottom-0 opacity-40">
        <svg width="140" height="120" viewBox="0 0 140 120" fill="none">
          <path d="M0 120 Q20 60 80 20 Q100 10 120 0 Q80 40 60 80 Q40 100 0 120Z" fill="#a8d8b0"/>
          <path d="M0 120 Q30 80 50 60" stroke="#7dbb90" strokeWidth="2" fill="none"/>
        </svg>
      </div>
      <div className="absolute right-0 top-0 opacity-30 rotate-180">
        <svg width="100" height="80" viewBox="0 0 100 80" fill="none">
          <path d="M0 80 Q15 40 60 10 Q80 0 100 0 Q70 30 50 55 Q30 70 0 80Z" fill="#c5e8cc"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left text */}
          <div className="animate-fade-up">
            {/* Decorative dots */}
            <div className="flex gap-2 mb-4">
              <span className="w-3 h-3 bg-pink-400 rounded-full inline-block" />
              <span className="w-3 h-3 bg-lemon-200 rounded-full inline-block" />
              <span className="w-3 h-3 bg-mint-200 rounded-full inline-block" />
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-stone-800 leading-tight mb-2">
              Sweet Dreams,
            </h1>
            <h1 className="text-5xl lg:text-6xl font-bold text-pink-500 leading-tight mb-6">
              Safe Sleep
            </h1>
            <div className="flex items-center gap-3 text-stone-600 text-lg mb-8">
              <span className="font-medium">Cozy</span>
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400 inline-block" />
              <span className="font-medium">Safe</span>
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400 inline-block" />
              <span className="font-medium">Crafted for little ones</span>
            </div>
            <Link
              href="#products"
              className="inline-flex items-center gap-3 bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-xl hover:scale-105"
            >
              Shop Now
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Right image */}
          <div className="relative animate-fade-up delay-200 flex justify-center">
            {/* Floating badge */}
            <div className="absolute top-4 left-4 bg-white rounded-2xl px-4 py-3 shadow-soft z-10 animate-float">
              <div className="text-xs text-gray-500 font-medium">Best Seller 🏆</div>
              <div className="text-sm font-bold text-stone-800">Cloud Crib</div>
              <div className="text-pink-500 font-bold text-sm">₹24,999</div>
            </div>
            {/* Rating badge */}
            <div className="absolute bottom-8 right-4 bg-white rounded-2xl px-4 py-3 shadow-soft z-10 animate-float delay-300">
              <div className="flex items-center gap-1.5">
                <span className="text-yellow-400 text-lg">★</span>
                <span className="font-bold text-stone-800">4.9</span>
                <span className="text-xs text-gray-400">(2.4k)</span>
              </div>
              <div className="text-xs text-gray-500">Parent Reviews</div>
            </div>

            {/* Main image */}
            <div className="relative w-full max-w-lg h-80 lg:h-96 rounded-5xl overflow-hidden shadow-hover">
              <Image
                src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80"
                alt="Adorable baby sleeping peacefully in a white crib"
                fill
                className="object-cover"
                priority
              />
              {/* Soft overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-pink-100/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
