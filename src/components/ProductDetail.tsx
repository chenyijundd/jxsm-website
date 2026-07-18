"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { site } from "@/data/site";

export function ProductDetail({ product, backHref, backLabel }: { product: Product; backHref: string; backLabel: string }) {
  const [showQR, setShowQR] = useState(false);

  return (
    <>
      {/* 小程序码弹窗 */}
      {showQR && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setShowQR(false)}
        >
          <div
            className="bg-white rounded-xl p-6 max-w-xs w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={site.platforms.miniprogram.qrcode}
              alt="微信小程序码"
              className="w-full h-auto rounded"
            />
            <p className="text-center text-sm text-ink/60 mt-4">
              微信扫一扫进入「{site.platforms.miniprogram.name}」
            </p>
            <p className="text-center text-xs text-ink/30 mt-1">
              点击弹窗外部关闭
            </p>
          </div>
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 py-16">
        <a href={backHref} className="text-sm text-ink/40 hover:text-gold transition-colors">← {backLabel}</a>

        <div className="mt-6 bg-white border border-gold/20 rounded-lg overflow-hidden">
          <div className="aspect-[16/9] bg-gradient-to-br from-paper-dark to-paper flex items-center justify-center">
            {product.category === "玉佩系列" || product.category === "手串系列" ? (
              <svg className="w-24 h-24 opacity-20" viewBox="0 0 56 56" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="28" cy="28" r="18" />
                <circle cx="28" cy="28" r="7" />
                <line x1="28" y1="10" x2="28" y2="4" strokeOpacity="0.5" />
                <line x1="28" y1="46" x2="28" y2="52" strokeOpacity="0.5" />
              </svg>
            ) : (
              <svg className="w-24 h-24 opacity-20" viewBox="0 0 56 56" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round">
                <line x1="28" y1="50" x2="28" y2="16" />
                <circle cx="28" cy="13" r="3" fill="#C9A96E" stroke="none" />
                <path d="M28 11 Q20 6 25 1" strokeOpacity="0.5" />
                <path d="M28 10 Q36 5 31 0" strokeOpacity="0.35" />
              </svg>
            )}
          </div>

          <div className="p-8 md:p-10">
            <span className="text-xs text-gold tracking-widest">{product.category}</span>
            <h1 className="text-2xl md:text-3xl font-bold text-ink mt-2 tracking-wide">{product.name}</h1>
            <p className="text-gold mt-2 font-medium">{product.tagline}</p>

            <div className="mt-8 bg-paper rounded-lg p-6 border border-gold/10">
              <h2 className="text-sm font-bold text-gold tracking-widest mb-3">传承渊源</h2>
              <p className="text-sm text-ink/60 leading-relaxed italic">{product.myth}</p>
            </div>

            <div className="mt-8">
              <h2 className="text-lg font-bold text-ink tracking-wide mb-3">产品介绍</h2>
              <p className="text-sm text-ink/60 leading-relaxed">{product.description}</p>
            </div>

            <div className="mt-8">
              <h2 className="text-lg font-bold text-ink tracking-wide mb-3">功效</h2>
              <div className="flex flex-wrap gap-2">
                {product.effect.map((e) => (
                  <span key={e} className="px-3 py-1 bg-gold/10 text-gold text-xs rounded-full">{e}</span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-ink/5 pt-6">
              <div>
                <span className="text-xs text-ink/40">参考价格区间</span>
                <p className="text-xl font-bold text-ink mt-1">{product.priceRange}</p>
              </div>
              <button
                onClick={() => setShowQR(true)}
                className="px-6 py-3 bg-gold text-ink font-bold text-sm tracking-widest hover:bg-gold-light transition-colors rounded cursor-pointer"
              >
                微信小程序购买
              </button>
            </div>

            <div className="mt-4 p-4 bg-vermillion/5 border border-vermillion/20 rounded text-sm text-ink/50">
              所有产品请通过微信小程序购买。扫描小程序码或在微信中搜索「{site.platforms.miniprogram.name}」进入商城。
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
