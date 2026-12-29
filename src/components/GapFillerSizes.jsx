"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const AUTOPLAY_MS = 3000;
const WHATSAPP_NUMBER = "917669988825";
const R2 = "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/";
const IMG_A = R2 + "65b6450c-4dc2-4e3d-9248-9590f4132bee";
const IMG_B = R2 + "3d7fb175-342c-4c19-a033-4b6ef15f3155";

const groups = [
  ["100 × 200mm", 237, IMG_A, "/products/gap-filler-100mm-x-200mm", [
    "Shoe Gap Filler for Footwear Packaging",
    "Air Cushion Gap Filler for Shoe Box Packing",
    "Gap Filler for Small Parcel Packaging",
  ]],
  ["200 × 200mm", 118, IMG_B, "/products/gap-filler-200mmx-200mm-118-pcs", [
    "Shoe Gap Filler for Sports Shoes Packaging",
    "Air Gap Filler for Mobile Accessories Packaging",
    "Gap Filler for E-commerce Parcel Packing",
  ]],
  ["200 × 300mm", 78, IMG_A, "/products/gap-filler-200mmx-300mm", [
    "Shoe Gap Filler for Shoe and Sneaker Packaging",
    "Gap Filler for Footwear and Sandal Packaging",
    "Air Cushion Filler for Courier Box Packaging",
  ]],
  ["300 × 400mm", 52, IMG_A, "/products/gap-filler-300mm-x-400mm", [
    "Shoe Gap Filler for Large Footwear Boxes",
    "Gap Filler for Handbag and Leather Product Packaging",
    "Air Cushion Filler for Glass Product Packaging",
  ]],
  ["400 × 400mm", 29, IMG_B, "/products/gap-filler-320mm-x-390mm", [
    "Large Shoe Gap Filler for Bulk Footwear Packaging",
    "Gap Filler for Large Carton Box Packaging",
    "Air Cushion Gap Filler for Furniture Packaging",
  ]],
];

const gapFillerProducts = groups
  .flatMap(([size, quantity, image, slug, titles]) =>
    titles.map((title) => ({ size, quantity, image, slug, name: `${title} – ${size}, ${quantity} Pcs` }))
  )
  .map((product, index) => ({ id: index + 1, ...product }));

const SIZES = ["All", ...groups.map(([size]) => size)];
const MOBILE_LIMIT = 6;
const NO_SCROLLBAR = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

function GapFillerCard({ product, onHover, hideOnPhone }) {
  return (
    <li
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onHover(false)}
      className={`min-w-0 sm:w-[46%] sm:shrink-0 sm:snap-start md:w-[31%] xl:w-[23.5%] ${hideOnPhone ? "max-sm:hidden" : ""}`}
    >
      <div className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-[#E3E7E9] bg-white transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(18,59,93,0.14)]">
        <div data-quote data-product={product.name} className="relative aspect-square overflow-hidden bg-[#EEF4F7]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            unoptimized
            sizes="(max-width: 639px) 45vw, (max-width: 768px) 46vw, (max-width: 1280px) 31vw, 320px"
            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
          />
          <span className="absolute left-2 top-2 rounded-sm bg-[#F5A623] px-2 py-1 text-[11px] font-black text-[#123B5D] sm:text-[12px]">
            {product.size}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-3 sm:p-4">
          <h3 data-quote data-product={product.name} className="line-clamp-3 text-[13px] font-bold leading-snug text-[#202830] sm:text-[15px]">{product.name}</h3>
          <div className=" pt-0 sm:pt-4">
            {/* <span className="inline-block rounded-sm bg-[#EEF4F7] px-2 py-1 text-[12px] font-bold text-[#123B5D]">{product.quantity} Pcs</span> */}
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                data-quote
                data-product={product.name}
                className="h-9 min-w-0 flex-1 rounded-full bg-[#123B5D] px-2 text-[12px] font-bold text-white transition-colors hover:bg-[#F5A623] hover:text-[#123B5D] sm:text-[13px]"
              >
                Get a Quote
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I am interested in ${product.name}. Please share the price.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire on WhatsApp about ${product.name}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition-colors hover:bg-[#1DA851]"
              >
                <FaWhatsapp aria-hidden="true" size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function GapFillerSizes() {
  const [activeSize, setActiveSize] = useState("All");
  const [paused, setPaused] = useState(false);
  const [scroll, setScroll] = useState({ atStart: true, atEnd: false, visible: 1, offset: 0 });
  const trackRef = useRef(null);

  const products = activeSize === "All" ? gapFillerProducts : gapFillerProducts.filter((p) => p.size === activeSize);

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

  /* AUTOMATIC SLIDER (tablet and desktop only) */
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      const el = trackRef.current;
      if (!el || el.children.length < 2 || !window.matchMedia("(min-width: 640px)").matches) return;

      const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: "smooth" });
    }, AUTOPLAY_MS);

    return () => clearInterval(timer);
  }, [paused, activeSize]);

  const slide = (direction) => {
    const el = trackRef.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: "smooth" });
  };

  const arrowClass =
    "flex h-10 w-10 items-center justify-center rounded-full border border-[#123B5D]/30 text-[#123B5D] transition-colors hover:bg-[#123B5D] hover:text-white disabled:pointer-events-none disabled:opacity-30";

  return (
    <section className="w-full overflow-hidden bg-[#F5F4EF] py-6 lg:py-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-7 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-[26px] font-black leading-tight tracking-[-0.04em] text-[#202830] sm:text-[36px]">
              Gap fillers <span className="text-[#123B5D]">in every size</span>
            </h2>
            <p className="mt-2 text-[16px] text-[#66737D]">Choose a size to match your box.</p>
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
        <div className={`mt-3 md:mt-6 flex gap-2 overflow-x-auto pb-1 ${NO_SCROLLBAR}`}>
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

        {/* Phones: 2-column grid. Larger screens: slider */}
        <ul
          ref={trackRef}
          onScroll={updateScroll}
          className={`mt-5 grid grid-cols-2 gap-3 sm:flex sm:snap-x sm:snap-mandatory sm:gap-4 sm:overflow-x-auto sm:pb-2 ${NO_SCROLLBAR}`}
        >
          {products.map((product, index) => (
            <GapFillerCard
              key={product.id}
              product={product}
              onHover={setPaused}
              hideOnPhone={index >= MOBILE_LIMIT}
            />
          ))}
        </ul>

        {/* WhatsApp Now (phones only) */}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            activeSize === "All"
              ? "Hi, I am interested in your gap fillers. Please share the price."
              : `Hi, I am interested in ${activeSize} gap fillers. Please share the price.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-[13px] font-bold text-white transition-colors hover:bg-[#1DA851] sm:hidden"
        >
          <FaWhatsapp aria-hidden="true" size={18} />
          WhatsApp Now
        </a>

        {/* Progress bar */}
        <div aria-hidden="true" className="relative mt-4 hidden h-[3px] bg-[#123B5D]/10 sm:block">
          <span
            className="absolute inset-y-0 bg-[#F5A623]"
            style={{ width: `${scroll.visible * 100}%`, left: `${scroll.offset * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}