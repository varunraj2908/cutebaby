import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 mb-10">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">🛏</span>
              </div>
              <span className="text-white font-bold text-xl">LittleDreams</span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed mb-4">
              Crafting safe, cozy sleeping spaces for little ones since 2015.
              Every baby deserves sweet dreams.
            </p>
            <div className="flex gap-3">
              {["📘", "📷", "🐦", "📌"].map((icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="w-9 h-9 bg-stone-800 hover:bg-pink-500 rounded-full flex items-center justify-center transition-colors text-sm"
                >
                  {icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: "Shop", links: ["All Products", "New Arrivals", "Bestsellers", "Sale", "Gift Cards"] },
            { title: "Support", links: ["Contact Us", "Track Order", "Returns", "Assembly Guide", "Warranty"] },
            { title: "Company", links: ["About Us", "Careers", "Press", "Affiliates", "Blog"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-sm text-stone-400 hover:text-pink-400 transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-500">
            &copy; 2024 LittleDreams. All rights reserved. Made with ❤️ for little ones.
          </p>
          <div className="flex gap-4 text-xs text-stone-500">
            <Link href="#" className="hover:text-pink-400">Privacy Policy</Link>
            <Link href="#" className="hover:text-pink-400">Terms of Service</Link>
            <Link href="#" className="hover:text-pink-400">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
