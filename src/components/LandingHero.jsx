"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function LandingHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Dotted background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.25]" />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 py-10 sm:px-7 sm:py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14 lg:py-16">
        {/* LEFT: text */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center lg:text-left"
        >
          <p className="inline-flex items-center gap-3 text-[12px] font-black uppercase tracking-[0.18em] text-[#2F7180]">
            <span className="h-[2px] w-8 bg-[#F5A623]" />
            D PACK gap fillers
          </p>

          <h1 className="mt-4 text-[38px] font-black leading-[1.02] tracking-[-0.045em] text-[#202830] sm:text-[54px] xl:text-[68px]">
            Fill the gap.
            <br />
            <span className="text-[#123B5D]">Delivered right.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-[480px] text-[16px] leading-7 text-[#66737D] sm:text-[18px] lg:mx-0">
            Air cushion gap fillers for shoe boxes, courier parcels and large
            cartons, in five sizes from 100 × 200mm to 400 × 400mm.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 rounded-full bg-[#123B5D] py-3 pl-6 pr-3 text-[12px] font-black uppercase tracking-[0.05em] text-white transition-colors duration-300 hover:bg-[#F5A623] hover:text-[#123B5D]"
            >
              Shop products
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight size={14} />
              </span>
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-[#123B5D]/30 px-6 py-[15px] text-[12px] font-black uppercase tracking-[0.05em] text-[#123B5D] transition-colors duration-300 hover:border-[#123B5D] hover:bg-white"
            >
              Get a bulk quote
            </Link>
          </div>

          <ul className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-[#123B5D]/15 pt-5 text-[13px] font-bold text-[#202830] lg:justify-start">
            {["Footwear", "E-commerce parcels", "Courier boxes", "Large cartons"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-[#F5A623]" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* RIGHT: single image */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[420px] min-w-0 overflow-hidden rounded-[10px] bg-[#DCE9ED] shadow-[0_14px_40px_rgba(18,59,93,0.10)] sm:h-[588px]"
        >
          <Image
            src="https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee"
            alt="D PACK air cushion gap filler"
            fill
            unoptimized
            priority
            className="object-fill"
          />
        </motion.div>
      </div>
    </section>
  );
}