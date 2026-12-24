"use client";

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import {
  Archive,
  ArrowRight,
  Check,
  Mail,
  Package,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Wind,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { handleCallClick, handleWhatsappClick } from "@/lib/track";
import Highlight from "@/components/Highlight";
import Categories from "@/components/Categories";
import Clientele from "../cart/Clientele";
import { BiComment } from "react-icons/bi";
const tracking = { source: "Air Column Bag Delhi", obj: { name: "Air Column Bag" } };

const button =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-center text-[15px] font-semibold transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623]";

const heroButton =
  "inline-flex min-h-12 flex-auto items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623]";

const input =
  "mt-1 w-full rounded-lg border border-[#123B5D]/15 bg-[#F6F7F9] px-3 py-2 text-[14px] text-[#123B5D] focus:border-[#F5A623] focus:outline-2 focus:outline-[#F5A623]";

const highlightsList = [
  "Fitted to your product size",
  "One-way self-sealing valve",
  "Rolls, pouches, U and L shapes",
  "Clear or printed finish",
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Protect against knocks:",
    text: "Air-filled columns cushion your product from shocks and vibration in transit.",
  },
  {
    icon: Wind,
    title: "Keep protection going:",
    text: "Each column holds its own air, so one puncture need not deflate the whole bag.",
  },
  {
    icon: Archive,
    title: "Save storage space:",
    text: "Bags stay flat until you need them, which suits small shops and busy warehouses.",
  },
  {
    icon: Package,
    title: "Pack with less effort:",
    text: "Inflate, insert, seal and box. A fitted bag can cut the need for extra filler.",
  },
  {
    icon: Sparkles,
    title: "Present your product well:",
    text: "A neat, snug wrap looks more professional when your customer opens the parcel.",
  },
];

const formatHeadings = [
  "Your product",
  "Best format",
  "How it helps",
  "Check before dispatch",
];

const formats = [
  ["Bottles and jars", "Bottle bag", "Surrounds the bottle or jar with air cushioning", "Neck and base are covered"],
  ["Laptops and tablets", "Pouch or U shape", "Cushions the edges and reduces movement", "Screen and corners are protected"],
  ["Toner cartridges", "Fitted pouch", "Holds the cartridge snugly", "No movement inside the carton"],
  ["Ceramics and décor", "Cut-to-fit roll", "Wraps uneven shapes", "Projecting parts are wrapped"],
  ["Cosmetics", "Small pouch", "Keeps small items cushioned and separate", "Caps are closed tightly"],
];

const specifications = [
  ["Material", "Multi-layer PE/PA co-extruded film"],
  ["Film thickness", "50–80 microns"],
  ["Column width", "2–6 cm"],
  ["Formats", "Rolls, pouches, U shape, L shape"],
  ["Valve", "One-way, self-sealing"],
  ["Inflation", "Hand pump or compressor"],
  ["Size", "As per product dimensions"],
  ["Surface finish", "Clear or printed"],
  ["Static protection", "Standard or anti-static"],
  ["Storage", "Flat, in a cool and dry place"],
  ["Reusability", "Possible if film and valves are undamaged"],
];

const priceFactors = [
  "Bag size",
  "Film thickness",
  "Shape or format",
  "Printing",
  "Order quantity",
];

const sizeSteps = [
  "Note your product's length, width, height and weight.",
  "Check the bag's inflated size, because inflation reduces the inner space.",
  "Pack a sample and do a drop test before ordering in bulk.",
];

const packSteps = [
  "Inflate until the columns feel firm but not tight.",
  "Insert the product and check that every corner is covered.",
  "Fold and tape the open end.",
  "Place it in a snug carton.",
];

const faqs = [
  [
    "What is the price of an air column bag in Delhi?",
    "It depends on size, thickness, shape, printing and quantity. Share these details to get a quote.",
  ],
  [
    "Is an air column bag better than bubble wrap?",
    "It depends on the product. Air column bags give a shaped fit with separate air chambers, which suits bottles and electronics. Bubble wrap is handy for wrapping irregular items and filling small gaps.",
  ],
  [
    "Are air column bags suitable for heavy items?",
    "It depends on the weight, shape and edges. Heavy goods may need extra packaging.",
  ],
  [
    "Do I need an inflation machine?",
    "A hand pump works for small volumes. A compressor suits regular dispatch.",
  ],
  [
    "Can air column bags be reused?",
    "Yes, if the film and valves are undamaged.",
  ],
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const section = "py-14 sm:py-20";
const h2 = "text-[28px] leading-tight text-[#123B5D] sm:text-[38px]";
const body = "text-[16px] leading-7 text-[#4A5B6D]";
// Keeps a text column in place on desktop, below the site header
const sticky = "lg:sticky lg:top-24 lg:self-start";

function Heading({ children, className = "" }) {
  return (
    <div className={className}>
      <span aria-hidden="true" className="mb-4 block h-[3px] w-10 bg-[#F5A623]" />
      <h2 className={h2}>{children}</h2>
    </div>
  );
}

function Photo({
  src,
  alt,
  priority = false,
  ratio = "aspect-square",
  sizes = "(max-width: 1024px) 100vw, 550px",
}) {
  return (
    <div className={`relative w-full overflow-hidden rounded-3xl border border-[#123B5D]/10 bg-white ${ratio}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
        unoptimized
      />
    </div>
  );
}

function Steps({ title, steps, children }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  // Start the animation once, when the card scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`h-full transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="group relative h-full overflow-hidden rounded-3xl border border-[#123B5D]/10 bg-gradient-to-br from-white to-[#EEF4FA] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#123B5D]/10 motion-reduce:transform-none sm:p-9">
        {/* amber bar that sweeps across on hover */}
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-[0.15] bg-[#F5A623] transition-transform duration-500 group-hover:scale-x-100" />

        {/* soft decorative circle */}
        <span aria-hidden="true" className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#F5A623]/10 transition-transform duration-500 group-hover:scale-150" />

        <h2 className={`relative ${h2}`}>{title}</h2>

        <ol className="relative mt-7 space-y-5">
          {steps.map((step, index) => (
            <li
              key={step}
              style={{ transitionDelay: `${300 + index * 200}ms` }}
              className={`relative flex gap-4 transition-all duration-500 motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                visible ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
              }`}
            >
              {/* connecting line between numbers */}
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  style={{ transitionDelay: `${500 + index * 200}ms` }}
                  className={`absolute -bottom-5 left-[17px] top-9 w-0.5 origin-top bg-[#F5A623]/50 transition-transform duration-500 motion-reduce:scale-y-100 motion-reduce:transition-none ${
                    visible ? "scale-y-100" : "scale-y-0"
                  }`}
                />
              )}
              <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#123B5D] text-[15px] font-semibold text-[#F5A623] ring-4 ring-[#123B5D]/5 transition-colors duration-300 group-hover:bg-[#F5A623] group-hover:text-[#081A33]">
                {index + 1}
              </span>
              <p className={`pt-1 ${body}`}>{step}</p>
            </li>
          ))}
        </ol>

        <div className="relative">{children}</div>
      </div>
    </div>
  );
}

export default function AirColumnBagDelhiPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("Sending...");

    try {
      const websiteUrl = window.location.hostname + window.location.pathname;
      const formData = {
        platform: websiteUrl,
        platformEmail: "dpacksolutionindia@gmail.com",
        supplierToken: "6a266629a0e54917311a8ce5",
        name,
        phone,
        email,
        place: "N/A",
        product,
        message,
      };

      const { data } = await axios.post(
        "https://brandbnalo.com/api/form/add",
        formData
      );

      if (data?.success) {
        setStatus("✅ Enquiry sent successfully!");
        setLoading(false);

        const whatsappText = `Hi, I am ${name}.

Email: ${email}
Product: ${product}

Message: ${message}

Contact: ${phone}`;

        const waUrl = `https://wa.me/917669988825?text=${encodeURIComponent(
          whatsappText
        )}`;

        setTimeout(() => {
          window.open(waUrl, "_blank");
        }, 1000);

        setName("");
        setEmail("");
        setPhone("");
        setProduct("");
        setMessage("");
      } else {
        setStatus("❌ Failed to send. Please try again.");
        setLoading(false);
      }
    } catch (error) {
      console.log(error);
      setStatus("❌ Server error. Try again later.");
      setLoading(false);
    }
  };

  return (
    <div className="overflow-clip text-[#123B5D]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* HERO */}
      <section className="bg-[#EEF4FA] text-[#123B5D]">
        <div className="mx-auto grid w-full max-w-[90%] items-center gap-8 px-4 py-8 sm:px-6 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-10 lg:px-8">
          {/* Text content */}
          <div className={sticky}>
            <h1 className="text-[38px] leading-[1.08] sm:text-[56px] lg:-mt-2">
              Air Column Bag in <span className="text-[#D98C00]">Delhi</span>
            </h1>
            <h2 className="mt-5 text-[21px] leading-snug sm:text-[26px]">
              Air Column Bag in Delhi for Safe Product Packaging
            </h2>
            <p className={`mt-5 max-w-[620px] ${body}`}>
              One broken bottle or cracked screen can mean a return, a
              replacement cost and an unhappy customer. Dpack Shop offers{" "}
              <Link href="/" className="font-semibold text-[#A66B00] underline underline-offset-4">
                air column bags
              </Link>{" "}
              in Delhi for online sellers, manufacturers, traders and exporters
              who want their products to arrive in good shape.
            </p>

            {/* Buttons: stacked on mobile, side by side from sm up */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#products"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-none bg-[#123B5D] px-8 text-[14px] font-semibold text-white transition-colors hover:bg-[#081A33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623]"
              >
                Explore Products
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a
                href="#quote"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-none bg-[#F5A623] px-8 text-[14px] font-semibold text-white transition-colors hover:bg-[#D98C00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123B5D]"
              >
                <BiComment size={18} aria-hidden="true" />
                Get a Quote
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Image: on top for mobile, on the right for desktop */}
          <div className="order-first lg:order-none">
            <Photo
              src="/18%20(3).webp"
              alt="Air column bags in different shapes and sizes"
              priority
              ratio="aspect-square lg:aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <Highlight />

      {/* ENQUIRY */}
      <section id="enquiry" className="scroll-mt-24 bg-[#123B5D] py-8 text-white sm:py-10">
        <div className="mx-auto grid w-full max-w-[90%] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:px-8">
          <div className={sticky}>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[13px] font-semibold">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#F5A623]" />
              Supplying across Delhi
            </p>
            <h2 className="mt-4 text-[28px] leading-[1.15] sm:text-[40px]">
              Get Custom <span className="text-[#F5A623]">Air Column Bags</span> for Your Products
            </h2>
            <p className="mt-3 leading-7 text-white/80">
              Dpack Shop offers air column bags for online sellers, manufacturers,
              traders and exporters across Delhi.
            </p>
            <p className="mt-2 text-[14px] leading-6 text-white/60">
              Choose a format that suits your product, cushions it in transit and
              stores flat until you need it.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {highlightsList.map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-[14px] font-semibold">
                  <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5A623]">
                    <Check size={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-l-4 border-[#F5A623] pl-4 font-semibold">
              Ask for a sample before ordering in bulk
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-x-3 gap-y-3 rounded-3xl bg-white p-5 text-[#123B5D] shadow-2xl sm:grid-cols-2 sm:p-6">
            <h3 className="text-[20px] sm:col-span-2">Get a Quotation</h3>
            <label className="block text-[13px] font-semibold">
              Name <span className="text-red-600">*</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
                className={input}
              />
            </label>
            <label className="block text-[13px] font-semibold">
              Mobile / WhatsApp number <span className="text-red-600">*</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                autoComplete="tel"
                className={input}
              />
            </label>
            <label className="block text-[13px] font-semibold">
              Email <span className="text-red-600">*</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className={input}
              />
            </label>
            <label className="block text-[13px] font-semibold">
              Bag type <span className="text-red-600">*</span>
              <select
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                required
                className={input}
              >
                <option value="">Select bag type</option>
                {formats.map(([item]) => (
                  <option key={item} value={`Air column bag for ${item}`}>
                    {item}
                  </option>
                ))}
                <option value="Air column bag (other)">Other</option>
              </select>
            </label>
            <label className="block text-[13px] font-semibold sm:col-span-2">
              Message
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={2}
                placeholder="Product size, weight, quantity and PIN code"
                className={input}
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className={`${button} w-full sm:col-span-2 bg-[#F5A623] text-[#081A33] disabled:cursor-not-allowed disabled:opacity-60`}
            >
              {loading ? "Sending..." : "Get My Quote"}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <p role="status" className="text-center text-[13px] empty:hidden sm:col-span-2">
              {status}
            </p>
            <p className="text-center text-[13px] text-[#4A5B6D] sm:col-span-2">
              Call +91-7701988825 or{" "}
              <a
                href="https://wa.me/917669988825"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsappClick(tracking)}
                className="font-semibold text-green-700 underline"
              >
                chat on WhatsApp
              </a>
            </p>
          </form>
        </div>
      </section>

      {/* WHAT IS */}
      <section className="py-12">
        <div className="mx-auto grid w-full max-w-[90%] items-start gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Photo
            src="/13%20(4).webp"
            alt="Air column roll with inflated air columns"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className={sticky}>
            <Heading>What Is an Air Column Bag?</Heading>
            <p className="mt-6 text-[18px] leading-8 text-[#4A5B6D]">
              An air column bag is an inflatable protective wrap made of
              connected air chambers. A one-way valve holds the air inside each
              column. If one column is punctured, the others can stay inflated
              and keep cushioning your product.
            </p>

            <div className="mt-8 flex max-w-[420px] gap-3">
              <a
                href="https://wa.me/917669988825"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsappClick(tracking)}
                aria-label="WhatsApp +91-7669988825"
                className={`${heroButton} bg-[#25D366]`}
              >
                <FaWhatsapp size={18} aria-hidden="true" />
                WhatsApp
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a
                href="tel:+917701988825"
                onClick={() => handleCallClick(tracking)}
                aria-label="Call +91-7701988825"
                className={`${heroButton} bg-[#F5A623]`}
              >
                <Phone size={18} aria-hidden="true" />
                Call Now
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
   <div id="products" className="scroll-mt-24">
        <Categories />
      </div>
      {/* WHY */}
      <section className={`${section} bg-white`}>
        <div className="mx-auto w-full max-w-[90%] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
            <Heading>Why Use Air Column Packaging?</Heading>
            <a
              href="#quote"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F5A623] px-7 py-3 font-semibold text-[#081A33] transition-colors hover:bg-[#D98C00]"
            >
              Get Quote
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <p className={`mt-5 max-w-[760px] ${body}`}>
            Transit damage can cost you more than the product itself. You may
            also pay for return shipping and a replacement, and risk losing the
            customer&apos;s trust. Air column packaging helps you reduce that risk.
          </p>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-[#123B5D]/10 bg-[#F6F7F9] p-6">
                <Icon size={26} className="text-[#D98C00]" aria-hidden="true" />
                <h3 className="mt-4 text-[19px]">{title}</h3>
                <p className={`mt-2 ${body}`}>{text}</p>
              </li>
            ))}
            <li className="rounded-2xl bg-[#F5A623] p-6 text-[#081A33]">
              <p className="text-[18px] leading-8">
                <strong>Test it before you order in bulk.</strong> Ask for a
                sample, pack your own product and run a drop test.
              </p>
            </li>
          </ul>
        </div>
      </section>

   

      {/* FORMATS */}
      <section className={section}>
        <div className="mx-auto w-full max-w-[90%] px-4 sm:px-6 lg:px-8">
          <Heading>Choose the Right Air Column Bag and Ship With Confidence</Heading>
          <p className={`mt-5 max-w-[760px] ${body}`}>
            Every product breaks differently. A bottle cracks at the neck, while
            a laptop gets damaged at the screen or corners. Pick the format that
            protects the weak point.
          </p>

          {/* Swipeable cards on mobile, table from md up */}
          <p className="mt-7 text-[13px] font-semibold text-[#A66B00] md:hidden">
            Swipe to see more →
          </p>
          <table className="mt-3 block w-full text-left md:mt-9 md:table md:overflow-hidden md:rounded-2xl md:bg-white">
            <thead className="sr-only md:not-sr-only md:table-header-group">
              <tr className="bg-[#123B5D] text-white">
                {formatHeadings.map((heading) => (
                  <th key={heading} scope="col" className="px-5 py-4 text-[15px] font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:table-row-group">
              {formats.map((row) => (
                <tr
                  key={row[0]}
                  className="block w-[80%] shrink-0 snap-start rounded-2xl border border-[#123B5D]/10 bg-white p-5 sm:w-[46%] md:table-row md:w-auto md:rounded-none md:border-0 md:border-b md:p-0"
                >
                  {row.map((cell, index) => (
                    <td
                      key={cell}
                      className={`block py-1.5 md:table-cell md:px-5 md:py-4 md:align-top ${
                        index === 0
                          ? "text-[17px] font-semibold"
                          : "text-[15px] text-[#4A5B6D]"
                      }`}
                    >
                      {index > 0 && (
                        <span
                          aria-hidden="true"
                          className="block text-[12px] font-semibold uppercase tracking-wider text-[#A66B00] md:hidden"
                        >
                          {formatHeadings[index]}
                        </span>
                      )}
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-6 rounded-2xl border-l-4 border-[#F5A623] bg-white p-5 leading-7 text-[#4A5B6D]">
            <strong className="text-[#123B5D]">Not sure which bag to choose?</strong>{" "}
            Send us your product photo, size and weight. We will suggest a
            suitable format before you place a bulk order.
          </p>
        </div>
      </section>

      <Clientele />

      {/* SPECIFICATIONS + PRICE */}
      <section className={`${section} bg-white`}>
        <div className="mx-auto grid w-full max-w-[90%] items-start gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div className={sticky}>
            <Heading>Air Column Bag Specifications</Heading>
            <table className="mt-8 w-full text-left text-[15px]">
              <thead className="sr-only">
                <tr>
                  <th scope="col">Attribute</th>
                  <th scope="col">Details</th>
                </tr>
              </thead>
              <tbody>
                {specifications.map(([name, detail]) => (
                  <tr key={name} className="border-b border-[#123B5D]/10 odd:bg-[#F6F7F9]">
                    <th scope="row" className="w-[40%] px-4 py-3.5 align-top font-semibold">{name}</th>
                    <td className="px-4 py-3.5 text-[#4A5B6D]">{detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-6">
            <Photo src="/22.webp" alt="Laptop in an air column bag" />
            <div className="rounded-3xl bg-[#081A33] p-7 text-white sm:p-9">
              <h2 className="text-[28px] leading-tight">Air Column Bag Price in Delhi</h2>
              <p className="mt-4 text-white/75">The price depends on five things:</p>
              <ol className="mt-4 space-y-3">
                {priceFactors.map((factor) => (
                  <li key={factor} className="flex items-center gap-3">
                    <Check size={18} className="text-[#F5A623]" aria-hidden="true" />
                    {factor}
                  </li>
                ))}
              </ol>
              <p className="mt-5 leading-7 text-white/75">
                Send us these details, and we will share a quote for your
                requirement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SIZE + PACKING */}
      <section className={section}>
        <div className="mx-auto grid w-full max-w-[90%] items-stretch gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Steps title="How to Choose the Right Size" steps={sizeSteps} />
          <Steps title="How to Pack" steps={packSteps}>
            <p className="mt-6 rounded-xl bg-[#FFF4DE] p-4 leading-7 text-[#5C3D00]">
              In Delhi&apos;s summer heat, avoid over-inflating and keep packed goods
              out of direct sun.
            </p>
          </Steps>
        </div>
      </section>

      {/* MANUFACTURER & SUPPLIER */}
      <section className="grid bg-white lg:grid-cols-2">
        <div className={`px-4 py-14 sm:px-6 sm:py-20 lg:pl-[calc(5%+2rem)] lg:pr-12 ${sticky}`}>
          <Heading>Air Column Bag Manufacturer and Supplier in Delhi</Heading>
          <p className={`mt-6 ${body}`}>
            Manufacturers and traders in Okhla, Naraina, Mayapuri, Wazirpur,
            Bawana and Narela can use these bags for goods that need transit
            protection. They also suit fragile goods dispatched from Nehru
            Place, Bhagirath Palace and Sadar Bazar.
          </p>
          <p className={`mt-4 ${body}`}>
            Before placing a bulk order, check film quality, air retention,
            size accuracy and delivery time. Ask us for a sample and test it
            with your own product.
          </p>
        </div>

        {/* Image container: wave-shaped left edge */}
        <div className="relative min-h-[320px] lg:min-h-[560px]">
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <clipPath id="supplierWave" clipPathUnits="objectBoundingBox">
              <path d="M0.16,0 H1 V1 H0.1 C-0.04,0.82 0.04,0.66 0.14,0.52 C0.26,0.34 -0.02,0.18 0.16,0 Z" />
            </clipPath>
          </svg>

          {/* amber layer behind the photo */}
          <div className="absolute inset-0 bg-[#F5A623] lg:[clip-path:url(#supplierWave)]" />

          {/* photo, shifted right so the amber edge shows */}
          <div className="absolute inset-0 lg:left-3 lg:[clip-path:url(#supplierWave)]">
            <Image
              src="/36.webp"
              alt="Air column packaging beside a carton"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="grid lg:grid-cols-2">
        <div className={`px-4 py-14 sm:px-6 sm:py-20 lg:pl-[calc(5%+2rem)] lg:pr-12 ${sticky}`}>
          <Heading>Frequently Asked Questions</Heading>
          <div className="mt-8 space-y-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-2xl border border-[#123B5D]/10 bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[18px]">{question}</h3>
                  <Plus size={20} className="shrink-0 text-[#D98C00] transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className={`px-5 pb-5 ${body}`}>{answer}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Features panel */}
        <div className="flex flex-col justify-center bg-[#123B5D] px-4 py-14 text-white sm:px-6 sm:py-20 lg:pl-12 lg:pr-[calc(5%+2rem)]">
          <h2 className="text-[28px] leading-tight sm:text-[34px]">
            Key <span className="text-[#F5A623]">Features</span>
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {benefits.slice(0, 4).map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Icon size={26} className="text-[#F5A623]" aria-hidden="true" />
                <h3 className="mt-3 text-[17px]">{title.replace(":", "")}</h3>
                <p className="mt-2 text-[14px] leading-6 text-white/75">{text}</p>
              </li>
            ))}
          </ul>
          <a href="#quote" className={`${button} mt-8 self-start bg-[#F5A623] text-[#081A33]`}>
            Get a Quote
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* QUOTE */}
      <section id="quote" className="scroll-mt-24 bg-[#123B5D] py-14 text-center text-white sm:py-20">
        <div className="mx-auto w-full max-w-[90%] px-4 sm:px-6 lg:px-8">
          <h2 className="text-[30px] leading-tight sm:text-[40px]">Get Your Air Column Bag Quote</h2>
          <p className="mx-auto mt-4 max-w-[640px] leading-7 text-white/80">
            Send us your <strong className="text-[#F5A623]">product size, weight, quantity and PIN code</strong>.
            We will help you pick a suitable format for your product.
          </p>
          <div className="mx-auto mt-8 flex max-w-[720px] flex-col gap-2 lg:flex-row">
            <a
              href="https://wa.me/917669988825"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWhatsappClick(tracking)}
              aria-label="WhatsApp +91-7669988825"
              className={`${heroButton} bg-[#25D366]`}
            >
              <FaWhatsapp size={18} aria-hidden="true" />
              WhatsApp
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href="tel:+917701988825"
              onClick={() => handleCallClick(tracking)}
              aria-label="Call +91-7701988825"
              className={`${heroButton} bg-[#F5A623]`}
            >
              <Phone size={18} aria-hidden="true" />
              Call Now
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href="mailto:dpacksolutionindia@gmail.com"
              className={`${button} border border-white/30 text-white`}
            >
              <Mail size={18} className="shrink-0" aria-hidden="true" />
              <span className="min-w-0 break-all">dpacksolutionindia@gmail.com</span>
              <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}