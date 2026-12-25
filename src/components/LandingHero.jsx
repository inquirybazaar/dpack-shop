"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function LandingHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mt-[6px] w-full overflow-hidden bg-white sm:mt-6">
      <div className="relative mx-auto w-full max-w-[1920px]">
        {/* Visually hidden heading, kept for SEO and screen readers */}
        <h1 className="sr-only">
          Bulk Packaging Air Bags &amp; Gap Fillers Manufacturer &amp; Supplier
        </h1>

        {/* The browser downloads only the image that matches the screen size */}
        <picture>
          <source media="(min-width: 1024px)" srcSet="/landing_new.png" />
          <img
            src="/inquiry_n.jpeg"
            alt="D PACK air column bag around a wine bottle, air pillows and a film roll in a warehouse"
            fetchPriority="high"
            loading="eager"
            className="block h-auto w-full"
          />
        </picture>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-2 left-3 z-10 sm:bottom-6 sm:left-8 lg:bottom-[10%] lg:left-[3.9%]"
        >
          <Link
            href="/contact"
            data-quote
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A00] px-3 py-1.5 text-[12px] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[14px] font-bold text-white shadow-lg transition-colors hover:bg-[#0B2341] lg:px-7 lg:py-3 lg:text-[16px]"
          >
            Get your best quote
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}