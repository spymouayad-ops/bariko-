"use client";

import { useState } from "react";
import ProductArt from "./ProductArt";

const SWATCHES = [
  { name: "بني جوزي", hex: "#5b3a29" },
  { name: "أخضر زيتي", hex: "#5e6b4a" },
  { name: "بيج رملي", hex: "#cdb795" },
  { name: "أسود مطفي", hex: "#2b2725" },
  { name: "رمادي دخاني", hex: "#5b5b5b" },
];

export default function HeroInteractive({
  heroVideoUrl,
  siteName,
  tagline,
}: {
  heroVideoUrl: string;
  siteName: string;
  tagline: string;
}) {
  const [active, setActive] = useState(SWATCHES[0]);

  return (
    <section className="relative overflow-hidden">
      {heroVideoUrl ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src={heroVideoUrl}
        />
      ) : (
        <div className="absolute inset-0 bg-[var(--cream-deep)] texture-noise" />
      )}
      {heroVideoUrl && <div className="absolute inset-0 bg-[var(--walnut)]/55" />}

      <div className="relative max-w-6xl mx-auto px-5 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
        <div className={heroVideoUrl ? "text-[var(--cream)]" : "text-[var(--walnut)]"}>
          <p className="text-sm tracking-[0.2em] uppercase opacity-70 mb-3">أثاث منزلي · هوية جزائرية</p>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.1] mb-5">{siteName}</h1>
          <p className={`max-w-md leading-relaxed mb-8 ${heroVideoUrl ? "opacity-90" : "text-[var(--walnut-soft)]"}`}>
            {tagline}
          </p>
          <a
            href="#products"
            className="inline-flex items-center gap-2 bg-[var(--terracotta)] text-white px-6 py-3 rounded-full hover:bg-[var(--terracotta-deep)] transition-colors focus-ring"
          >
            تصفح المنتجات
          </a>
        </div>

        <div className="animate-fade-up">
          <div className="bg-[var(--paper)]/95 border border-[var(--line)] rounded-3xl p-6 backdrop-blur shadow-xl max-w-sm mx-auto">
            <ProductArt imageKey="sofa" color={active.hex} className="w-full h-48" />
            <p className="text-center text-sm text-[var(--walnut-soft)] mt-3 mb-3">
              اختر اللون الذي يناسب صالونك
            </p>
            <div className="flex items-center justify-center gap-2.5">
              {SWATCHES.map((s) => (
                <button
                  key={s.name}
                  aria-label={s.name}
                  onClick={() => setActive(s)}
                  className="w-7 h-7 rounded-full border-2 transition-transform focus-ring"
                  style={{
                    backgroundColor: s.hex,
                    borderColor: active.hex === s.hex ? "var(--terracotta)" : "transparent",
                    transform: active.hex === s.hex ? "scale(1.2)" : "scale(1)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
