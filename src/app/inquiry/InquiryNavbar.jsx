"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { handleCallClick, handleWhatsappClick } from "@/lib/track";

// Each href matches a section id in Inquiry.jsx.
// Only use "#section" links here: this navbar must never leave the page.
const sectionLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Categories", href: "#categories" },
  { name: "Contact Us", href: "#contact" },
];

const WHATSAPP_URL = `https://wa.me/917669988825?text=${encodeURIComponent(
  "Hi, I am interested in your packaging products. Please share the price."
)}`;

const trackWhatsapp = () => handleWhatsappClick({ source: "Dpack Ecom", obj: "N/A" });
const trackCall = () => handleCallClick({ source: "Dpack Ecom", obj: "N/A" });

export default function InquiryNavbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    // top-8 keeps the bar below the fixed advertising strip
    <header className="sticky top-8 z-[100] w-full border-b border-[#E5E7EB] bg-white shadow-sm">
      <div className="mx-auto flex h-[66px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-[74px] sm:px-5 lg:px-8">
        <a href="#home" onClick={() => setOpen(false)} className="shrink-0">
          <Image
            src="/logo (21).webp"
            alt="DPACK"
            width={165}
            height={55}
            priority
            unoptimized
            className="h-[39px] w-auto max-w-[145px] object-contain sm:h-[48px] sm:max-w-[165px]"
          />
        </a>

        <nav aria-label="Page sections" className="hidden items-center gap-6 xl:flex">
          {sectionLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative whitespace-nowrap py-3 text-[14px] font-semibold uppercase text-[#171717] transition-colors hover:text-[#F5A623]"
            >
              {item.name}
              <span className="absolute bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#F5A623] transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="tel:+917701988825"
            onClick={trackCall}
            aria-label="Call +91-7701988825"
            className="flex h-10 items-center gap-2 whitespace-nowrap px-2 text-[14px] font-semibold text-[#171717] transition-colors hover:text-[#F5A623]"
          >
            <Phone aria-hidden="true" size={20} strokeWidth={1.8} />
            <span className="hidden md:inline">+91-7701988825</span>
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackWhatsapp}
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition-colors hover:bg-[#1DA851]"
          >
            <FaWhatsapp aria-hidden="true" size={22} />
          </a>

          {/* data-quote opens the quote popup in Inquiry.jsx */}
          <button
            type="button"
            data-quote
            onClick={() => setOpen(false)}
            className="hidden h-10 cursor-pointer whitespace-nowrap rounded-full bg-[#F5A623] px-5 text-[14px] font-bold text-[#0C203A] transition-colors hover:bg-[#0C203A] hover:text-white sm:block"
          >
            Get a Quote
          </button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="inquiry-mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F6E7E1] text-[#F5A623] xl:hidden"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="inquiry-mobile-menu"
          aria-label="Page sections"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-110px)] overflow-y-auto border-t border-[#E5E7EB] bg-white px-4 py-2 shadow-lg sm:px-5 xl:hidden"
        >
          {sectionLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-[#E5E7EB] py-3.5 text-[14px] font-semibold uppercase text-[#0C203A] transition-colors last:border-b-0 hover:text-[#F5A623]"
            >
              {item.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
