"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";

const features = ["Heavy-Duty Protection", "Custom Sizes", "Factory Direct Pricing"];

export default function LandingHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="w-full overflow-hidden bg-white">
      {/* The container lets desktop text scale with the artwork (cqw units) */}
      <div className="relative mx-auto max-w-[1920px] [container-type:inline-size]">
        {/* Mobile: image first, then content. Desktop height: 12/5 is lean, 16/9 was the original */}
        <div className="flex flex-col-reverse lg:block lg:aspect-[12/5]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 px-5 pb-6 pt-3 sm:px-8 lg:absolute lg:inset-y-0 lg:left-[3.9cqw] lg:flex lg:flex-col lg:justify-center lg:p-0"
          >
            <h1 className="text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#0B2341] sm:text-[44px] lg:text-[3.8cqw]">
              <span className="block font-bold lg:whitespace-nowrap">Bulk Packaging</span>
              <span className="block font-bold lg:whitespace-nowrap">Air Bags &amp; Gap Fillers</span>
              <span className="block font-bold text-[#FF5A00] lg:whitespace-nowrap">
                Manufacturer &amp; Supplier
              </span>
            </h1>

            <p className="mt-3 max-w-[560px] text-[15px] font-semibold leading-[1.4] text-[#24354F] sm:text-[18px] lg:mt-[1cqw] lg:max-w-[40cqw] lg:text-[1.55cqw]">
              Protect Your Products During Storage &amp; Transportation with
              Reliable Bulk Packaging Solutions.
            </p>

            <ul className="mt-3 flex flex-wrap gap-2 lg:mt-[1.3cqw] lg:flex-nowrap lg:gap-[0.8cqw]">
              {features.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 whitespace-nowrap rounded-full border border-[#AEB9CC] bg-white/70 px-3 py-1.5 text-[13px] font-semibold text-[#14284A] lg:gap-[0.5cqw] lg:px-[0.8cqw] lg:py-[0.4cqw] lg:text-[1.15cqw]"
                >
                  <Check aria-hidden="true" strokeWidth={3} className="h-[1.1em] w-[1.1em] text-[#22A652]" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center gap-3 lg:mt-[1.5cqw]">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A00] px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#0B2341]"
              >
                Get your best quote
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
              {/* <Link
                href="/products"
                className="rounded-full border border-[#0B2341]/30 bg-white/70 px-5 py-[9px] text-[14px] font-bold text-[#0B2341] transition-colors hover:border-[#0B2341]"
              >
                Shop products
              </Link> */}
            </div>
          </motion.div>

          <div className="relative aspect-[16/10] w-full sm:aspect-[2/1] lg:absolute lg:inset-0 lg:aspect-auto">
            <Image
              src="/about_landing_new.png"
              alt="D PACK air column bag around a wine bottle, air pillows and a film roll in a warehouse"
              fill
              priority
              unoptimized
              className="object-cover object-right"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent lg:hidden"
            />
          </div>
        </div>
      </div>
    </section>
  );
}