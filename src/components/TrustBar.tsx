const perks = [
  { icon: "🚚", title: "Free Delivery", desc: "On orders above ₹999" },
  { icon: "🔄", title: "Easy Returns", desc: "30-day hassle-free returns" },
  { icon: "🛡️", title: "Safe & Certified", desc: "BIS & EU safety standards" },
  { icon: "💬", title: "24/7 Support", desc: "Always here to help" },
];

export default function TrustBar() {
  return (
    <section className="bg-white border-y border-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {perks.map((perk) => (
            <div key={perk.title} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-pink-50 flex items-center justify-center text-2xl flex-shrink-0">
                {perk.icon}
              </div>
              <div>
                <div className="font-semibold text-stone-800 text-sm">{perk.title}</div>
                <div className="text-xs text-stone-500">{perk.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
