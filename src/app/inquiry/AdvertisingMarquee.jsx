
"use client";

import { Megaphone } from "lucide-react";

export default function AdvertisingMarquee() {
  return (
    <section className="advertising-marquee-section fixed left-0 top-0 z-[9999] flex h-8 w-full items-center overflow-hidden bg-gradient-to-r from-[#101a3b] via-[#1c3077] to-[#101a3b]">

      {/* Edge Fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#101a3b] to-transparent md:w-24" />

      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#101a3b] to-transparent md:w-24" />

      {/* Marquee Track */}
      <div className="advertising-marquee flex w-max items-center">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center"
            aria-hidden={group === 1 ? "true" : undefined}
          >
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="flex shrink-0 items-center gap-3 px-5 md:gap-3 md:px-8"
              >
                {/* Golden Icon */}
                <div className="flex h-5 w-5 items-center justify-center rounded-full border border-[#c5a45d]/60 text-[#f5d77a] shadow-[0_0_15px_rgba(245,215,122,0.25)] md:h-6 md:w-6">
                  <Megaphone className="size-4" strokeWidth={1.5} />
                </div>

                {/* Advertising Text */}
                <span className="whitespace-nowrap font-serif text-center text-[11px] font-semibold uppercase tracking-[2px] text-[#c4cce4] md:text-xs">
                  Advertising by
                </span>

                {/* Clickable Brand Name */}
                <a
                  href="https://inquirybazaar.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={group === 1 ? -1 : undefined}
                  className="whitespace-nowrap font-serif text-xs font-bold uppercase tracking-[3px] text-white transition-colors duration-300 hover:text-[#f5d77a] md:text-xs"
                >
                  Inquiry Bazaar
                </a>

              </div>
            ))}
          </div>
        ))}
      </div>

      <style jsx>{`
        .advertising-marquee-section {
          border-top: 2px solid #c5a45d;
          border-bottom: 2px solid #c5a45d;
        }

        .advertising-marquee {
          animation: advertising-marquee-scroll 40s linear infinite;
          will-change: transform;
        }

        section:hover .advertising-marquee {
          animation-play-state: paused;
        }

        @keyframes advertising-marquee-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .advertising-marquee {
            animation: none;
          }
        }
      `}</style>

      <style jsx global>{`
        body:has(.advertising-marquee) header {
          top: 2rem;
        }
      `}</style>
    </section>
  );
}
