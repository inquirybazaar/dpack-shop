"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const gapFillerProducts = [
    {
        id: 1,
        size: "100 × 200mm",
        name: "Shoe Gap Filler for Footwear Packaging – 100 × 200mm, 237 Pcs",
        quantity: 237,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-100mm-x-200mm",
    },
    {
        id: 2,
        size: "100 × 200mm",
        name: "Air Cushion Gap Filler for Shoe Box Packing – 100 × 200mm, 237 Pcs",
        quantity: 237,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-100mm-x-200mm",
    },
    {
        id: 3,
        size: "100 × 200mm",
        name: "Gap Filler for Small Parcel Packaging – 100 × 200mm, 237 Pcs",
        quantity: 237,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-100mm-x-200mm",
    },
    {
        id: 4,
        size: "200 × 200mm",
        name: "Shoe Gap Filler for Sports Shoes Packaging – 200 × 200mm, 118 Pcs",
        quantity: 118,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/3d7fb175-342c-4c19-a033-4b6ef15f3155",
        slug: "/products/gap-filler-200mmx-200mm-118-pcs",
    },
    {
        id: 5,
        size: "200 × 200mm",
        name: "Air Gap Filler for Mobile Accessories Packaging – 200 × 200mm, 118 Pcs",
        quantity: 118,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/3d7fb175-342c-4c19-a033-4b6ef15f3155",
        slug: "/products/gap-filler-200mmx-200mm-118-pcs",
    },
    {
        id: 6,
        size: "200 × 200mm",
        name: "Gap Filler for E-commerce Parcel Packing – 200 × 200mm, 118 Pcs",
        quantity: 118,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/3d7fb175-342c-4c19-a033-4b6ef15f3155",
        slug: "/products/gap-filler-200mmx-200mm-118-pcs",
    },
    {
        id: 7,
        size: "200 × 300mm",
        name: "Shoe Gap Filler for Shoe and Sneaker Packaging – 200 × 300mm, 78 Pcs",
        quantity: 78,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-200mmx-300mm",
    },
    {
        id: 8,
        size: "200 × 300mm",
        name: "Gap Filler for Footwear and Sandal Packaging – 200 × 300mm, 78 Pcs",
        quantity: 78,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-200mmx-300mm",
    },
    {
        id: 9,
        size: "200 × 300mm",
        name: "Air Cushion Filler for Courier Box Packaging – 200 × 300mm, 78 Pcs",
        quantity: 78,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-200mmx-300mm",
    },
    {
        id: 10,
        size: "300 × 400mm",
        name: "Shoe Gap Filler for Large Footwear Boxes – 300 × 400mm, 52 Pcs",
        quantity: 52,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-300mm-x-400mm",
    },
    {
        id: 11,
        size: "300 × 400mm",
        name: "Gap Filler for Handbag and Leather Product Packaging – 300 × 400mm, 52 Pcs",
        quantity: 52,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-300mm-x-400mm",
    },
    {
        id: 12,
        size: "300 × 400mm",
        name: "Air Cushion Filler for Glass Product Packaging – 300 × 400mm, 52 Pcs",
        quantity: 52,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-300mm-x-400mm",
    },
    {
        id: 13,
        size: "400 × 400mm",
        name: "Large Shoe Gap Filler for Bulk Footwear Packaging – 400 × 400mm, 29 Pcs",
        quantity: 29,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/3d7fb175-342c-4c19-a033-4b6ef15f3155",
        slug: "/products/gap-filler-320mm-x-390mm",
    },
    {
        id: 14,
        size: "400 × 400mm",
        name: "Gap Filler for Large Carton Box Packaging – 400 × 400mm, 29 Pcs",
        quantity: 29,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/3d7fb175-342c-4c19-a033-4b6ef15f3155",
        slug: "/products/gap-filler-320mm-x-390mm",
    },
    {
        id: 15,
        size: "400 × 400mm",
        name: "Air Cushion Gap Filler for Furniture Packaging – 400 × 400mm, 29 Pcs",
        quantity: 29,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/3d7fb175-342c-4c19-a033-4b6ef15f3155",
        slug: "/products/gap-filler-320mm-x-390mm",
    },
];

const SIZES = ["All", ...new Set(gapFillerProducts.map((p) => p.size))];

function GapFillerCard({ product }) {
  return (
    <li className="w-[78%] shrink-0 snap-start min-[480px]:w-[46%] md:w-[31%] xl:w-[23.5%]">
      <Link
        href={product.slug}
        className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-[#E3E7E9] bg-white transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(18,59,93,0.14)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#2F7180]"
      >
        <div className="relative aspect-square overflow-hidden bg-[#EEF4F7]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            unoptimized
            sizes="(max-width: 480px) 78vw, (max-width: 768px) 46vw, (max-width: 1280px) 31vw, 320px"
            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
          />
          <span className="absolute left-2 top-2 rounded-sm bg-[#F5A623] px-2 py-1 text-[12px] font-black text-[#123B5D]">
            {product.size}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <h3 className="line-clamp-3 text-[15px] font-bold leading-snug text-[#202830]">
            {product.name}
          </h3>

          <div className="mt-auto flex items-center justify-between pt-4">
            <span className="rounded-sm bg-[#EEF4F7] px-2 py-1 text-[12px] font-bold text-[#123B5D]">
              {product.quantity} Pcs
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#123B5D] text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}

export default function GapFillerSizes() {
  const [activeSize, setActiveSize] = useState("All");
  const [scroll, setScroll] = useState({
    atStart: true,
    atEnd: false,
    visible: 1,
    offset: 0,
  });
  const trackRef = useRef(null);

  const products =
    activeSize === "All"
      ? gapFillerProducts
      : gapFillerProducts.filter((p) => p.size === activeSize);

  /* Keeps the arrows and progress bar in step with the row */
  const updateScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    setScroll({
      atStart: el.scrollLeft <= 2,
      atEnd: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
      visible: el.clientWidth / el.scrollWidth,
      offset: el.scrollLeft / el.scrollWidth,
    });
  }, []);

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
    updateScroll();

    window.addEventListener("resize", updateScroll);
    return () => window.removeEventListener("resize", updateScroll);
  }, [activeSize, updateScroll]);

  const slide = (direction) => {
    const el = trackRef.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: "smooth" });
  };

  const arrowClass =
    "flex h-10 w-10 items-center justify-center rounded-full border border-[#123B5D]/30 text-[#123B5D] transition-colors hover:bg-[#123B5D] hover:text-white disabled:pointer-events-none disabled:opacity-30";

  return (
    <section className="w-full overflow-hidden bg-[#F5F4EF] py-10 lg:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-7 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-[26px] font-black leading-tight tracking-[-0.04em] text-[#202830] sm:text-[36px]">
              Gap fillers <span className="text-[#123B5D]">in every size</span>
            </h2>
            <p className="mt-2 text-[16px] text-[#66737D]">
              Choose a size to match your box.
            </p>
          </div>

          <div className="hidden shrink-0 gap-2 sm:flex">
            <button type="button" onClick={() => slide(-1)} disabled={scroll.atStart} aria-label="Previous products" className={arrowClass}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={() => slide(1)} disabled={scroll.atEnd} aria-label="Next products" className={arrowClass}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Size filter */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
          {SIZES.map((size) => (
            <button
              key={size}
              type="button"
              aria-pressed={activeSize === size}
              onClick={() => setActiveSize(size)}
              className={`shrink-0 rounded-full border px-4 py-2 text-[13px] font-bold transition-colors ${
                activeSize === size
                  ? "border-[#123B5D] bg-[#123B5D] text-white"
                  : "border-[#D5DCE0] bg-white text-[#123B5D] hover:border-[#123B5D]"
              }`}
            >
              {size === "All" ? "All sizes" : size}
            </button>
          ))}
        </div>

        {/* Slider row: swipe on touch screens, arrows on larger ones */}
        <ul
          ref={trackRef}
          onScroll={updateScroll}
          className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product) => (
            <GapFillerCard key={product.id} product={product} />
          ))}
        </ul>

        {/* Progress bar */}
        <div aria-hidden="true" className="relative mt-4 h-[3px] bg-[#123B5D]/10">
          <span
            className="absolute inset-y-0 bg-[#F5A623]"
            style={{
              width: `${scroll.visible * 100}%`,
              left: `${scroll.offset * 100}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
}