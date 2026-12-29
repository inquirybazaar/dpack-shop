"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Package } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getHomeProducts } from "@/lib/homeProducts";

const AUTOPLAY_MS = 3000;
const WHATSAPP_NUMBER = "917669988825";
const EASE = [0.22, 1, 0.36, 1];

/* Order of this object is the order of the cards */
const categoryDesign = {
  "dunnage-bags": { name: "Dunnage Air Bags", image: "/dunnage.webp", href: "/products-categories/dunnage-bag" },
  "air-column-bags": { name: "Air Column Bags", image: "/22.webp", href: "/products-categories/packaging-air-bags" },
  "air-column-roll": { name: "Air Column Rolls", image: "/18 (3).webp", href: "/products-categories/air-column-rolls" },
  "gap-filler": { name: "Gap Fillers", image: "/42.webp", href: "/products-categories/gap-filler" },
  "packaging-air-bags": { name: "Packaging Air Bags", image: "/36.webp", href: "/products-categories/packaging-air-bags" },
};

const categoryOrder = Object.keys(categoryDesign);

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: (index) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: index * 0.08, ease: EASE } }),
};

/* Phones: static 2-column grid. Tablet and desktop: horizontal slider */
const TRACK = "grid grid-cols-2 gap-3 sm:grid-flow-col sm:grid-cols-none sm:auto-cols-[220px] sm:gap-5 lg:auto-cols-[calc((100%-60px)/4)]";

function CategorySkeleton() {
  return (
    <div className="overflow-hidden rounded-[13px] bg-[#F7F4EE]">
      <div className="h-[130px] animate-pulse bg-[#E5E1DA] sm:h-[195px] lg:h-[210px]" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-3/4 animate-pulse rounded bg-[#DDD8D0]" />
        <div className="h-[2px] w-8 animate-pulse rounded bg-[#DDD8D0]" />
      </div>
    </div>
  );
}

export default function Categories() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [dots, setDots] = useState({ count: 1, active: 0 });

  useEffect(() => {
    let mounted = true;

    async function fetchProducts() {
      try {
        const result = await getHomeProducts();
        if (mounted) setProducts(Array.isArray(result) ? result : []);
      } catch (error) {
        console.error("Category products fetch error:", error);
        if (mounted) setProducts([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchProducts();
    return () => {
      mounted = false;
    };
  }, []);

  /* One dot per slider position */
  const getStep = (track) => {
    const first = track.children[0]?.offsetLeft;
    const next = Array.from(track.children).find((card) => card.offsetLeft > first);
    return next ? next.offsetLeft - first : 0;
  };

  const updateDots = () => {
    const track = trackRef.current;
    if (!track) return;

    const step = getStep(track);
    const max = track.scrollWidth - track.clientWidth;
    if (!step || max <= 4) return setDots({ count: 1, active: 0 });

    const count = Math.ceil((max - 4) / step) + 1;
    const active =
      track.scrollLeft >= max - 4 ? count - 1 : Math.min(count - 1, Math.round(track.scrollLeft / step));
    setDots({ count, active });
  };

  const goToDot = (index) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * getStep(track), behavior: reduceMotion ? "auto" : "smooth" });
  };

  useEffect(() => {
    if (loading) return;
    updateDots();
    window.addEventListener("resize", updateDots);
    return () => window.removeEventListener("resize", updateDots);
  }, [loading]);

  /* AUTOMATIC SLIDER: one card at a time, then back to the start */
  useEffect(() => {
    if (loading || paused || reduceMotion) return;

    const timer = setInterval(() => {
      if (!window.matchMedia("(min-width: 640px)").matches) return; // no slider on phones

      const track = trackRef.current;
      if (!track || track.children.length < 2) return;

      const first = track.children[0].offsetLeft;
      const nextColumn = Array.from(track.children).find((card) => card.offsetLeft > first);
      if (!nextColumn) return;
      const step = nextColumn.offsetLeft - first;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;

      track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + step, behavior: "smooth" });
    }, AUTOPLAY_MS);

    return () => clearInterval(timer);
  }, [loading, paused, reduceMotion]);

  const categories = useMemo(
    () =>
      categoryOrder.map((key, index) => ({
        id: key,
        ...categoryDesign[key],
        number: String(index + 1).padStart(2, "0"),
      })),
    []
  );

  if (loading) {
    return (
      <section className="w-full bg-[#F1EEE8] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="relative overflow-hidden rounded-[20px] bg-[#062033] px-5 py-7 shadow-[0_18px_50px_rgba(6,32,51,0.10)] sm:px-7 sm:py-9 lg:px-9 lg:py-10">
            <div className="mx-auto mb-8 max-w-xl text-center">
              <div className="mx-auto h-3 w-16 animate-pulse rounded bg-white/10" />
              <div className="mx-auto mt-4 h-10 w-64 max-w-full animate-pulse rounded bg-white/10" />
              <div className="mx-auto mt-3 h-4 w-72 max-w-full animate-pulse rounded bg-white/10" />
            </div>
            <div className={`${TRACK} overflow-hidden`}>
              {categoryOrder.map((key) => (
                <CategorySkeleton key={key} />
              ))}
              <div className="sm:hidden">
                <CategorySkeleton />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-[#F1EEE8] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="relative overflow-hidden rounded-[20px] bg-[#062033] px-4 py-7 shadow-[0_18px_50px_rgba(6,32,51,0.10)] sm:px-7 sm:py-9 lg:px-9 lg:py-10">
          <div className="pointer-events-none absolute -left-24 top-1/3 h-64 w-64 -translate-y-1/2 rounded-full bg-[#F5A623]/[0.06] blur-[90px]" />
          <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#1C5276]/30 blur-[100px]" />
          <div className="pointer-events-none absolute bottom-[-100px] left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#F5A623]/[0.035] blur-[100px]" />

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="mx-auto mb-7 w-full max-w-2xl text-center sm:mb-9 lg:mb-10"
            >
              <div className="flex items-center justify-center gap-2">
                <span className="font-quicksand text-[10px] font-bold uppercase tracking-[0.22em] text-[#F5A623]">DPACK</span>
                <motion.span
                  animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.15, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
                  className="text-[15px] text-[#F5A623]"
                >
                  ✦
                </motion.span>
              </div>
              <h2 className="mt-2 font-outfit text-[30px] font-semibold leading-tight tracking-[-0.04em] text-white sm:text-[36px] lg:text-[40px]">
                Explore Categories
              </h2>
              <p className="mx-auto mt-3 max-w-xl font-quicksand text-sm leading-6 text-white/60 sm:text-base">
                Protective packaging solutions designed for safe and secure transportation.
              </p>
            </motion.div>

            <div className="w-full min-w-0">
              <div
                ref={trackRef}
                onScroll={updateDots}
                onTouchStart={() => setPaused(true)}
                onTouchEnd={() => setPaused(false)}
                onTouchCancel={() => setPaused(false)}
                onFocus={(e) => setPaused(e.target.matches(":focus-visible"))}
                onBlur={() => setPaused(false)}
                className={`${TRACK} relative overflow-x-auto overscroll-x-contain pb-3 pt-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`}
              >
                {categories.map((category, index) => (
                  <motion.div
                    key={category.id}
                    custom={index}
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.15 }}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
                    onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
                    className="h-full min-w-0"
                  >
                    <div className="group relative block h-full overflow-hidden rounded-[13px] bg-[#F7F4EE] shadow-[0_10px_30px_rgba(0,0,0,0.10)] transition-all duration-500 hover:shadow-[0_18px_38px_rgba(0,0,0,0.18)]">
                      <div data-quote data-product={category.name} className="relative h-[130px] overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#F7F4EE_55%,#EDE8DF_100%)] sm:h-[195px] lg:h-[190px] xl:h-[215px]">
                        <div className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 blur-2xl transition-transform duration-700 group-hover:scale-125" />
                        <motion.div className="absolute inset-0" whileHover={{ scale: 1.06 }} transition={{ duration: 0.7, ease: EASE }}>
                          <Image
                            src={category.image}
                            alt={category.name}
                            fill
                            unoptimized
                            sizes="(max-width: 639px) 45vw, (max-width: 1023px) 220px, 25vw"
                            className="object-contain px-2 py-3 sm:px-5 sm:py-3"
                          />
                        </motion.div>
                        <div className="pointer-events-none absolute bottom-4 left-1/2 h-4 w-[55%] -translate-x-1/2 rounded-[50%] bg-black/10 blur-md transition-all duration-500 group-hover:w-[62%] group-hover:bg-black/15" />
                        <span className="absolute left-3 top-3 flex h-7 min-w-7 items-center justify-center rounded-full border border-black/[0.06] bg-white/90 px-1.5 font-outfit text-[9px] font-semibold text-[#062033] shadow-sm backdrop-blur-sm">
                          {category.number}
                        </span>
                      </div>

                      <div className="relative flex flex-col border-t border-black/[0.06] px-2 py-4 sm:px-4">
                        <h3 data-quote data-product={category.name} className="min-h-[32px] font-outfit text-[14px] font-semibold leading-[1.4] text-[#15191C] transition-colors duration-300 group-hover:text-[#D78B00] sm:text-[16px]">
                          {category.name}
                        </h3>
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <button
                            type="button"
                            data-quote
                            data-product={category.name}
                            className="h-9 min-w-0 flex-1 whitespace-nowrap rounded-lg bg-[#062033] px-1 font-outfit text-[11px] font-semibold text-white transition-colors hover:bg-[#F5A623] hover:text-[#062033] sm:text-sm"
                          >
                            Get a Quote
                          </button>
                          <a
                            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I am interested in ${category.name}. Please share the price.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Enquire on WhatsApp about ${category.name}`}
                            className="flex h-9 w-8 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-white transition-colors hover:bg-[#1DA851] sm:w-9"
                          >
                            <FaWhatsapp aria-hidden="true" size={18} />
                          </a>
                        </div>
                      </div>

                      <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#F5A623] transition-all duration-500 group-hover:w-full" />
                    </div>
                  </motion.div>
                ))}

                {/* Phones only: one card covering every category */}
                <motion.div
                  custom={categories.length}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.15 }}
                  className="h-full min-w-0 sm:hidden"
                >
                  <button
                    type="button"
                    data-quote
                    data-product="All Categories"
                    className="flex h-full w-full flex-col items-start rounded-[13px] bg-[#F5A623] px-3 py-4 text-left text-[#062033] shadow-[0_10px_30px_rgba(0,0,0,0.10)]"
                  >
                    <Package aria-hidden="true" size={26} />
                    <span className="mt-3 font-outfit text-[16px] font-semibold leading-tight">All Categories</span>
                    <span className="mt-2 font-quicksand text-[11px] font-semibold leading-4">
                      One enquiry for all your packaging needs:
                    </span>
                    <span className="mt-2 space-y-1 font-quicksand text-[11px] leading-4">
                      {categories.map((category) => (
                        <span key={category.id} className="block">• {category.name}</span>
                      ))}
                    </span>
                    <span className="mt-auto block w-full pt-3">
                      <span className="flex h-9 w-full items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-[#062033] font-outfit text-[11px] font-semibold text-white">
                        Get a Quote
                        <ArrowUpRight aria-hidden="true" size={14} />
                      </span>
                    </span>
                  </button>
                </motion.div>
              </div>

              {/* Indicator dots (tablet and desktop, where the row slides) */}
              {dots.count > 1 && (
                <div className="mt-3 hidden items-center justify-center sm:flex">
                  {Array.from({ length: dots.count }, (_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => goToDot(index)}
                      aria-label={`Go to slide ${index + 1}`}
                      aria-current={dots.active === index ? "true" : undefined}
                      className="group/dot px-1 py-2"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          dots.active === index ? "w-6 bg-[#F5A623]" : "w-2 bg-white/30 group-hover/dot:bg-white/60"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}