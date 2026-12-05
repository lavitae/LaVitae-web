"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  const { images } = product;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (images.length < 2 || paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 3500);
    return () => clearInterval(id);
  }, [images.length, paused]);

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-surface shadow-sm shadow-brand-900/5 transition-colors">
      <div
        className="relative h-56 w-full bg-brand-50"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={i === 0 ? product.name : ""}
            fill
            className={`object-contain transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            sizes="(min-width: 768px) 50vw, 100vw"
            priority={i === 0}
          />
        ))}

        {images.length > 1 && (
          <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Show image ${i + 1} of ${images.length}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-4 bg-brand-600" : "w-1.5 bg-brand-100"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-semibold text-brand-700">{product.name}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{product.description}</p>
        <div className="mt-5 flex flex-wrap gap-2 border-t border-brand-50 pt-5">
          {product.specs.map((spec) => (
            <span
              key={spec}
              className="rounded-full bg-gold-100 px-3 py-1 text-xs font-medium text-gold-600"
            >
              {spec}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
