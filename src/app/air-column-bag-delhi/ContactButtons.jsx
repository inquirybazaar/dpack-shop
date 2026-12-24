"use client";

import { Mail, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { handleCallClick, handleWhatsappClick } from "@/lib/track";

const tracking = { source: "Air Column Bag Delhi", obj: { name: "Air Column Bag" } };

const base =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-center text-[15px] font-semibold transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623]";

export default function ContactButtons({
  whatsappLabel = "WhatsApp",
  showEmail = false,
  className = "",
}) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <a
        href="https://wa.me/917669988825"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => handleWhatsappClick(tracking)}
        className={`${base} bg-[#25D366] text-[#081A33]`}
      >
        <FaWhatsapp size={20} aria-hidden="true" />
        <span>
          {whatsappLabel}:{" "}
          <span className="whitespace-nowrap">+91-7669988825</span>
        </span>
      </a>

      <a
        href="tel:+917701988825"
        onClick={() => handleCallClick(tracking)}
        className={`${base} bg-[#F5A623] text-[#081A33]`}
      >
        <Phone size={18} aria-hidden="true" />
        Call: +91-7701988825
      </a>

      {showEmail && (
        <a
          href="mailto:dpacksolutionindia@gmail.com"
          className={`${base} border border-white/30 text-white`}
        >
          <Mail size={18} aria-hidden="true" />
          Email: dpacksolutionindia@gmail.com
        </a>
      )}
    </div>
  );
}
