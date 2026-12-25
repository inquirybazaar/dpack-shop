"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const IMAGE_BASE =
  "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/";
const IMAGE_A = `${IMAGE_BASE}65b6450c-4dc2-4e3d-9248-9590f4132bee`;
const IMAGE_B = `${IMAGE_BASE}3d7fb175-342c-4c19-a033-4b6ef15f3155`;

/* One tile per gap filler size */
const PRODUCTS = [
  { id: 1, size: "100 × 200mm", quantity: 237, image: IMAGE_A, slug: "/products/gap-filler-100mm-x-200mm" },
  { id: 4, size: "200 × 200mm", quantity: 118, image: IMAGE_B, slug: "/products/gap-filler-200mmx-200mm-118-pcs" },
  { id: 7, size: "200 × 300mm", quantity: 78, image: IMAGE_A, slug: "/products/gap-filler-200mmx-300mm" },
  { id: 10, size: "300 × 400mm", quantity: 52, image: IMAGE_A, slug: "/products/gap-filler-300mm-x-400mm" },
  { id: 13, size: "400 × 400mm", quantity: 29, image: IMAGE_B, slug: "/products/gap-filler-320mm-x-390mm" },
];

/* Position and colour of each tile (same order as the products) */
const TILES = [
  {
    area: "col-span-4 row-span-4",
    surface: "bg-[#123B5D]",
  },
  {
    area: "col-span-2 row-span-3",
    surface: "bg-white",
  },
  {
    area: "col-span-2 row-span-3",
    surface: "bg-[#F5A623]",
  },
  {
    area: "col-span-2 row-span-2",
    surface: "bg-[#DCE9ED]",
  },
  {
    area: "col-span-2 row-span-2",
    surface: "bg-white",
  },
];

const EASE = [0.16, 1, 0.3, 1];

function ProductTile({ product, index, reduceMotion }) {
  const tile = TILES[index];
  const name = `Gap Filler ${product.size}`;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15 + index * 0.1, ease: EASE }}
      className={`${tile.area} min-w-0`}
    >
      <Link
        href={product.slug}
        className={`group relative block h-full w-full overflow-hidden rounded-[10px] ${tile.surface} shadow-[0_14px_40px_rgba(18,59,93,0.10)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F7180]`}
      >
        {/* Product image fills the whole tile */}
        <Image
          src={product.image}
          alt={`${name}, ${product.quantity} pieces`}
          fill
          unoptimized
          priority={index === 0}
          sizes="(max-width: 1024px) 66vw, 36vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
        />

        {/* Tile number */}
        <span
          aria-hidden="true"
          className="absolute left-2 top-2 z-10 rounded-sm bg-white px-1.5 py-0.5 text-[12px] font-black tracking-[0.1em] text-[#123B5D]"
        >
          0{index + 1}
        </span>

        {/* Name label, styled like a shipping tag */}
        <div
          className="absolute inset-x-2 bottom-2 z-10 flex items-center justify-between gap-2 rounded-[6px] bg-white px-2 py-1.5 shadow-sm sm:inset-x-3 sm:bottom-3 sm:px-2.5 sm:py-2"
        >
          <span className="min-w-0 border-l-[3px] border-[#F5A623] pl-2">
            <span className="block text-[12px] font-black leading-tight text-[#202830] sm:text-[14px]">
              {index === 0 ? name : product.size}
            </span>
            <span className="block text-[12px] leading-tight text-[#66737D]">
              {product.quantity} Pcs
            </span>
          </span>
          {index === 0 && (
            <span className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#123B5D] text-white transition-transform duration-300 group-hover:rotate-45 sm:flex">
              <ArrowUpRight size={14} />
            </span>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

export default function LandingHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Dotted background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage: "radial-gradient(#123B5D 0.7px, transparent 0.7px)",
          backgroundSize: "12px 12px",
        }}
      />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 py-10 sm:px-7 sm:py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14 lg:py-16">
        {/* LEFT: text */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="text-center lg:text-left"
        >
          <p className="inline-flex items-center gap-3 text-[12px] font-black uppercase tracking-[0.18em] text-[#2F7180]">
            <span className="h-[2px] w-8 bg-[#F5A623]" />
            D PACK gap fillers
          </p>

          <h1 className="mt-4 text-[38px] font-black leading-[1.02] tracking-[-0.045em] text-[#202830] sm:text-[54px] xl:text-[68px]">
            Fill the gap.
            <br />
            <span className="text-[#123B5D]">Delivered </span>
            <span className="relative inline-block text-[#123B5D]">
              right.
              
            </span>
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
            {["Footwear", "E-commerce parcels", "Courier boxes", "Large cartons"].map(
              (item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-[#F5A623]" />
                  {item}
                </li>
              )
            )}
          </ul>
        </motion.div>

        {/* RIGHT: product mosaic */}
        <div className="grid min-w-0 grid-cols-6 grid-rows-[repeat(6,62px)] gap-2 sm:grid-rows-[repeat(6,88px)] sm:gap-3">
          {PRODUCTS.map((product, index) => (
            <ProductTile
              key={product.id}
              product={product}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}