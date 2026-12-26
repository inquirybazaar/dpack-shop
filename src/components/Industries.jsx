"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaCouch, FaIndustry, FaMicrochip, FaShoppingCart, FaWineGlassAlt } from "react-icons/fa";
import { GiRunningShoe } from "react-icons/gi";

const industries = [
  { name: "E-commerce & Logistics", icon: FaShoppingCart, text: "Fill empty space and keep parcels steady in transit." },
  { name: "Footwear Industry", icon: GiRunningShoe, text: "Hold shoes in place and help boxes keep their shape." },
  { name: "Electronics Industry", icon: FaMicrochip, text: "Cushion devices and accessories against knocks." },
  { name: "Furniture Industry", icon: FaCouch, text: "Protect edges and fill large gaps in bulky cartons." },
  { name: "Glass Products", icon: FaWineGlassAlt, text: "Wrap bottles and glassware to reduce breakage." },
  { name: "Manufacturing Units", icon: FaIndustry, text: "Brace and secure loads for bulk dispatch." },
];

export default function IndustriesWeServe() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="industries-heading" className="w-full bg-[#F1EEE8] px-4 py-8 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[24px] bg-[#062033] px-3 py-5 sm:px-6 sm:py-7 lg:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#F5A623]/15 blur-[100px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#1C5276]/50 blur-[100px]" />

        <div className="relative">
          <div className="flex flex-col gap-1 px-1 lg:flex-row lg:items-end lg:justify-between lg:gap-4">
            <h2 id="industries-heading" className="text-[26px] font-black leading-tight tracking-[-0.04em] text-white sm:text-[32px]">
              Industries <span className="text-[#F5A623]">We Serve</span>
            </h2>
            <p className="max-w-md text-[13px] leading-5 text-white/65 sm:text-sm">
              Protective packaging matched to what you ship.
            </p>
          </div>

          <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
            {industries.map(({ name, icon: Icon, text, tags }, index) => (
              <motion.li
                key={name}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="min-w-0"
              >
                <button
                  type="button"
                  data-quote
                  aria-label={`Get a quote for ${name}`}
                  className="group flex h-full w-full flex-col items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] p-3 text-left transition-colors duration-300 hover:border-[#F5A623] hover:bg-white focus-visible:outline-2 focus-visible:outline-[#F5A623] sm:flex-row sm:items-center sm:gap-4 sm:p-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F5A623] text-[#062033] transition-colors group-hover:bg-[#062033] group-hover:text-[#F5A623] sm:h-12 sm:w-12">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-bold leading-snug text-white transition-colors group-hover:text-[#062033] sm:text-base">{name}</span>
                    <span className="mt-1 hidden text-[13px] leading-5 text-white/65 transition-colors group-hover:text-[#52606B] sm:block">{text}</span>
                  </span>

                  <ArrowUpRight aria-hidden="true" size={18} className="hidden shrink-0 self-start text-[#F5A623] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#062033] sm:block" />
                </button>
              </motion.li>
            ))}
          </ul>

          <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-[#F5A623] px-4 py-2.5">
            <p className="text-[13px] font-bold text-[#062033] sm:text-base">Don&apos;t see your industry?</p>
            <button type="button" data-quote className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#062033] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-white hover:text-[#062033]">
              Get a Quote
              <ArrowUpRight aria-hidden="true" size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}