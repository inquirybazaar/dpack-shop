"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const AUTOPLAY_MS = 3000;
const WHATSAPP_NUMBER = "917669988825";

/* Only these products are shown, in this order.
   "name" must match the product name saved in your database
   (spaces, capitals and symbols are ignored when matching). */
const AIR_BAGS = [
  { name: "Air Bag (210mm x 375mm)_38 pcs wine bottle ( 750 ml )", bottle: "750 ml", badge: "210 × 375mm", quantity: 38 },
  { name: "Air Bag (210mm x 330mm)_42 Pcs for 750 ML bottle", bottle: "750 ml", badge: "210 × 330mm", quantity: 42 },
  { name: "Air Bag (240mm x 375mm)_ 35 Pcs for 1 Ltr Wine Bottle", bottle: "1 Litre", badge: "240 × 375mm", quantity: 35 },
  { name: "Air Bag (240mm x 415mm)_28 Pcs for 1 Ltr bottle", bottle: "1 Litre", badge: "240 × 415mm", quantity: 28 },
  { name: "Airbag 1 Litre - 1kg (37 pcs)", bottle: "1 Litre", badge: "1 Litre", quantity: 37 },
];

const FILTERS = ["All", "750 ml", "1 Litre"];
const NO_SCROLLBAR = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

const normalizeName = (name) =>
  String(name || "").toLowerCase().replace(/×/g, "x").replace(/[^a-z0-9]/g, "");

function getProductImage(product) {
  let image = product?.image || product?.images?.[0] || product?.thumbnail;
  if (image && typeof image === "object") image = image.url || image.src;
  if (typeof image !== "string" || !image.trim()) return "/placeholder-product.webp";

  image = image.trim();
  return image.startsWith("products/") ? `/${image}` : image;
}

/* Picks the listed air bags out of the API response */
function pickAirBags(allProducts) {
  const byName = new Map(allProducts.map((p) => [normalizeName(p?.name), p]));

  return AIR_BAGS.flatMap((item) => {
    const match = byName.get(normalizeName(item.name));
    if (!match) {
      console.warn("Air bag not found in /api/products:", item.name);
      return [];
    }

    const slug = match.slug || match.handle || match._id || match.id;

    return [{
      ...item,
      id: match.id || match._id || slug,
      name: match.name,
      image: getProductImage(match),
      href: `/products/${slug}`,
    }];
  });
}

function AirBagCard({ product, onHover }) {
  return (
    <li
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onHover(false)}
      className="min-w-0 sm:w-[46%] sm:shrink-0 sm:snap-start md:w-[31%] xl:w-[23.5%]"
    >
      <div className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-[#E3E7E9] bg-white transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(18,59,93,0.14)]">
        <div data-quote data-product={product.name} className="relative aspect-square overflow-hidden bg-[#EEF4F7]">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
          />
          <span className="absolute left-2 top-2 rounded-sm bg-[#F5A623] px-2 py-1 text-[11px] font-black text-[#123B5D] sm:text-[12px]">
            {product.badge}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-3 sm:p-4">
          <h3 data-quote data-product={product.name} className="line-clamp-3 text-[13px] font-bold leading-snug text-[#202830] sm:text-[15px]">{product.name}</h3>
          <div className="mt-auto pt-3 sm:pt-4">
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

export default function LandingAirBagSizes() {
  const [activeSize, setActiveSize] = useState("All");
  const [paused, setPaused] = useState(false);
  const [scroll, setScroll] = useState({ atStart: true, atEnd: false, visible: 1, offset: 0 });
  const [airBags, setAirBags] = useState([]);
  const [loading, setLoading] = useState(true);
  const trackRef = useRef(null);

  const products = activeSize === "All" ? airBags : airBags.filter((p) => p.bottle === activeSize);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch("/api/products?page=1&limit=100", {
          cache: "no-store",
          signal: controller.signal,
        });
        const data = await response.json();

        if (!response.ok || data?.success === false) {
          throw new Error(data?.error || "Unable to load products.");
        }

        const list = Array.isArray(data) ? data : data?.products || data?.data || [];
        setAirBags(pickAirBags(list));
      } catch (error) {
        if (error.name !== "AbortError") console.error(error);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, []);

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
  }, [activeSize, products.length, updateScroll]);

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

  /* Hide the section if none of the products could be loaded */
  if (!loading && airBags.length === 0) return null;

  return (
    <section className="w-full overflow-hidden bg-[#F5F4EF] py-10 lg:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-7 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-[26px] font-black leading-tight tracking-[-0.04em] text-[#202830] sm:text-[36px]">
              Air bags <span className="text-[#123B5D]">for every bottle</span>
            </h2>
            <p className="mt-2 text-[16px] text-[#66737D]">Choose your bottle size.</p>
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
        <div className={`mt-6 flex gap-2 overflow-x-auto pb-1 ${NO_SCROLLBAR}`}>
          {FILTERS.map((size) => (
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
          {loading
            ? [1, 2, 3, 4].map((n) => (
                <li key={n} aria-hidden="true" className="aspect-[3/4] animate-pulse rounded-[10px] bg-[#E3E7E9] sm:w-[46%] sm:shrink-0 md:w-[31%] xl:w-[23.5%]" />
              ))
            : products.map((product) => (
                <AirBagCard key={product.id} product={product} onHover={setPaused} />
              ))}
        </ul>

        {/* WhatsApp Now (phones only) */}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            activeSize === "All"
              ? "Hi, I am interested in your air bags. Please share the price."
              : `Hi, I am interested in air bags for ${activeSize} bottles. Please share the price.`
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