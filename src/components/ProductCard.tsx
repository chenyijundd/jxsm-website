import Link from "next/link";
import type { Product } from "@/data/products";

export function ProductCard({ product, href }: { product: Product; href: string }) {
  return (
    <Link
      href={href}
      className="group block border border-gold/20 rounded-lg overflow-hidden bg-white hover:border-gold/50 hover:shadow-lg transition-all"
    >
      {/* 图片占位 */}
      <div className="aspect-[4/3] bg-gradient-to-br from-paper-dark to-paper flex items-center justify-center">
        {product.category === "核心香品" || product.category === "养生香品" || product.category === "修行香品" ? (
          <svg className="w-16 h-16 opacity-30" viewBox="0 0 56 56" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round">
            <line x1="28" y1="50" x2="28" y2="16" />
            <circle cx="28" cy="13" r="3" fill="#C9A96E" stroke="none" />
            <path d="M28 11 Q20 6 25 1" strokeOpacity="0.5" />
            <path d="M28 10 Q36 5 31 0" strokeOpacity="0.35" />
          </svg>
        ) : (
          <svg className="w-16 h-16 opacity-30" viewBox="0 0 56 56" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round">
            <circle cx="28" cy="28" r="18" />
            <circle cx="28" cy="28" r="7" />
            <line x1="28" y1="10" x2="28" y2="4" strokeOpacity="0.5" />
            <line x1="28" y1="46" x2="28" y2="52" strokeOpacity="0.5" />
          </svg>
        )}
      </div>
      <div className="p-5">
        <span className="text-xs text-gold tracking-widest">{product.category}</span>
        <h3 className="mt-1 text-lg font-bold text-ink group-hover:text-gold transition-colors">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-ink/60 line-clamp-2">{product.tagline}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-ink/40">{product.priceRange}</span>
          <span className="text-sm text-gold opacity-0 group-hover:opacity-100 transition-opacity">
            了解详情 →
          </span>
        </div>
      </div>
    </Link>
  );
}
