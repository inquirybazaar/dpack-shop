"use client";

import React, { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Search,
    SlidersHorizontal,
    ChevronRight,
    ChevronDown,
    ArrowUpRight,
    Package,
    Ruler,
    X,
    RotateCcw,
    PackageSearch,
    Phone,
    MessageCircle,
    Eye,
} from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { handleCallClick, handleWhatsappClick } from "@/lib/track";
import LandingHero from "@/components/LandingHero";
import GapFillerSizes from "@/components/GapFillerSizes";
import Clientele from "../cart/Clientele";
import Categories from "@/components/Categories";
import PromoBanners from "@/components/Banner";
import AboutUs from "../about-us/AboutUs";
import Testimonials from "@/components/Testimonials";
import LandingAbout from "@/components/LandingAbout";
const gapFillerProducts = [
    {
        id: 1,
        size: "100 × 200mm",
        name: "Shoe Gap Filler for Footwear Packaging – 100 × 200mm, 237 Pcs",
        quantity: 237,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-100mm-x-200mm",
    },
    {
        id: 2,
        size: "100 × 200mm",
        name: "Air Cushion Gap Filler for Shoe Box Packing – 100 × 200mm, 237 Pcs",
        quantity: 237,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-100mm-x-200mm",
    },
    {
        id: 3,
        size: "100 × 200mm",
        name: "Gap Filler for Small Parcel Packaging – 100 × 200mm, 237 Pcs",
        quantity: 237,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-100mm-x-200mm",
    },
    {
        id: 4,
        size: "200 × 200mm",
        name: "Shoe Gap Filler for Sports Shoes Packaging – 200 × 200mm, 118 Pcs",
        quantity: 118,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/3d7fb175-342c-4c19-a033-4b6ef15f3155",
        slug: "/products/gap-filler-200mmx-200mm-118-pcs",
    },
    {
        id: 5,
        size: "200 × 200mm",
        name: "Air Gap Filler for Mobile Accessories Packaging – 200 × 200mm, 118 Pcs",
        quantity: 118,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/3d7fb175-342c-4c19-a033-4b6ef15f3155",
        slug: "/products/gap-filler-200mmx-200mm-118-pcs",
    },
    {
        id: 6,
        size: "200 × 200mm",
        name: "Gap Filler for E-commerce Parcel Packing – 200 × 200mm, 118 Pcs",
        quantity: 118,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/3d7fb175-342c-4c19-a033-4b6ef15f3155",
        slug: "/products/gap-filler-200mmx-200mm-118-pcs",
    },
    {
        id: 7,
        size: "200 × 300mm",
        name: "Shoe Gap Filler for Shoe and Sneaker Packaging – 200 × 300mm, 78 Pcs",
        quantity: 78,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-200mmx-300mm",
    },
    {
        id: 8,
        size: "200 × 300mm",
        name: "Gap Filler for Footwear and Sandal Packaging – 200 × 300mm, 78 Pcs",
        quantity: 78,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-200mmx-300mm",
    },
    {
        id: 9,
        size: "200 × 300mm",
        name: "Air Cushion Filler for Courier Box Packaging – 200 × 300mm, 78 Pcs",
        quantity: 78,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-200mmx-300mm",
    },
    {
        id: 10,
        size: "300 × 400mm",
        name: "Shoe Gap Filler for Large Footwear Boxes – 300 × 400mm, 52 Pcs",
        quantity: 52,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-300mm-x-400mm",
    },
    {
        id: 11,
        size: "300 × 400mm",
        name: "Gap Filler for Handbag and Leather Product Packaging – 300 × 400mm, 52 Pcs",
        quantity: 52,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-300mm-x-400mm",
    },
    {
        id: 12,
        size: "300 × 400mm",
        name: "Air Cushion Filler for Glass Product Packaging – 300 × 400mm, 52 Pcs",
        quantity: 52,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/65b6450c-4dc2-4e3d-9248-9590f4132bee",
        slug: "/products/gap-filler-300mm-x-400mm",
    },
    {
        id: 13,
        size: "400 × 400mm",
        name: "Large Shoe Gap Filler for Bulk Footwear Packaging – 400 × 400mm, 29 Pcs",
        quantity: 29,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/3d7fb175-342c-4c19-a033-4b6ef15f3155",
        slug: "/products/gap-filler-320mm-x-390mm",
    },
    {
        id: 14,
        size: "400 × 400mm",
        name: "Gap Filler for Large Carton Box Packaging – 400 × 400mm, 29 Pcs",
        quantity: 29,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/3d7fb175-342c-4c19-a033-4b6ef15f3155",
        slug: "/products/gap-filler-320mm-x-390mm",
    },
    {
        id: 15,
        size: "400 × 400mm",
        name: "Air Cushion Gap Filler for Furniture Packaging – 400 × 400mm, 29 Pcs",
        quantity: 29,
        image: "https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/3d7fb175-342c-4c19-a033-4b6ef15f3155",
        slug: "/products/gap-filler-320mm-x-390mm",
    },
];

const sizes = [...new Set(gapFillerProducts.map((item) => item.size))];

export default function Inquiry() {
    const [search, setSearch] = useState("");
    const [selectedSizes, setSelectedSizes] = useState([]);
    const [sortBy, setSortBy] = useState("default");
    const [mobileFilter, setMobileFilter] = useState(false);
    const [name, setName] = useState("");
    const [company, setCompany] = useState("");
    const [phone, setPhone] = useState("");
    const [place, setPlace] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        const digitsOnlyPhone = phone.replace(/\D/g, "");
        const normalizedPhone =
            digitsOnlyPhone.length === 12 && digitsOnlyPhone.startsWith("91")
                ? digitsOnlyPhone.slice(2)
                : digitsOnlyPhone;

        if (!/^\d{10}$/.test(normalizedPhone)) {
            setStatus("Please enter a valid 10-digit mobile number.");
            return;
        }

        if (!name.trim()) {
            setStatus("Please enter your name.");
            return;
        }

        setLoading(true);
        setStatus("Sending...");

        try {
            const response = await fetch("/api/contact-enquiry", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: name.trim(),
                    company: company.trim(),
                    phone: normalizedPhone,
                    place: place.trim(),
                    email: email.trim(),
                    message: message.trim(),
                }),
            });

            const result = await response.json().catch(() => null);

            if (!response.ok || !result?.success) {
                throw new Error(
                    result?.error || result?.message || "Submission failed."
                );
            }

            setStatus("Your enquiry has been submitted successfully!");

            setName("");
            setCompany("");
            setPhone("");
            setPlace("");
            setEmail("");
            setMessage("");

        } catch (error) {
            setStatus(error.message || "Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    // Prevent background scrolling when mobile filter is open
    useEffect(() => {
        if (!mobileFilter) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleEscape = (e) => {
            if (e.key === "Escape") setMobileFilter(false);
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleEscape);
        };
    }, [mobileFilter]);

    // Toggle size filter
    const handleSizeChange = (size) => {
        setSelectedSizes((prev) =>
            prev.includes(size)
                ? prev.filter((item) => item !== size)
                : [...prev, size]
        );
    };

    // Reset all filters
    const clearFilters = () => {
        setSelectedSizes([]);
        setSearch("");
        setSortBy("default");
    };

    // Filter and sort products
    const filteredProducts = useMemo(() => {
        const searchValue = search.trim().toLowerCase();

        let products = gapFillerProducts.filter((product) => {
            const matchesSearch =
                product.name.toLowerCase().includes(searchValue) ||
                product.size.toLowerCase().includes(searchValue);

            const matchesSize =
                selectedSizes.length === 0 ||
                selectedSizes.includes(product.size);

            return matchesSearch && matchesSize;
        });

        switch (sortBy) {
            case "name-asc":
                products.sort((a, b) => a.name.localeCompare(b.name));
                break;

            case "name-desc":
                products.sort((a, b) => b.name.localeCompare(a.name));
                break;

            case "quantity-asc":
                products.sort((a, b) => a.quantity - b.quantity);
                break;

            case "quantity-desc":
                products.sort((a, b) => b.quantity - a.quantity);
                break;

            default:
                break;
        }

        return products;
    }, [search, selectedSizes, sortBy]);

    const hasFilters =
        selectedSizes.length > 0 ||
        search.trim() !== "" ||
        sortBy !== "default";

    // Reusable filter sidebar
    const renderFilters = () => (
        <div className="space-y-6">

            {/* Filter Heading */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-5">
                <div className="flex items-center gap-2">
                    <SlidersHorizontal size={19} />
                    <h2 className="text-lg font-semibold text-gray-900">
                        Filters
                    </h2>
                </div>

                <button
                    type="button"
                    onClick={clearFilters}
                    className="flex items-center gap-1 text-xs font-medium text-[var(--primary,#102A43)] hover:underline"
                >
                    <RotateCcw size={12} />
                    Reset
                </button>
            </div>

            {/* Size Filter */}
            <div>
                <div className="mb-5 flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">
                        Product Size
                    </h3>

                    <ChevronDown size={17} className="text-gray-500" />
                </div>

                <div className="space-y-3">
                    {sizes.map((size) => {
                        const count = gapFillerProducts.filter(
                            (product) => product.size === size
                        ).length;

                        const isSelected = selectedSizes.includes(size);

                        return (
                            <label
                                key={size}
                                className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-3 transition-all ${isSelected
                                    ? "border-[var(--primary,#102A43)] bg-gray-50"
                                    : "border-gray-200 hover:border-gray-400"
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        checked={isSelected}
                                        onChange={() => handleSizeChange(size)}
                                        className="h-4 w-4 cursor-pointer accent-[var(--primary,#102A43)]"
                                    />

                                    <span className="text-sm text-gray-700">
                                        {size}
                                    </span>
                                </div>

                                <span className="text-xs text-gray-400">
                                    ({count})
                                </span>
                            </label>
                        );
                    })}
                </div>
            </div>

            {/* Information */}
            <div className="rounded-xl bg-gray-50 p-4">
                <Package
                    size={25}
                    className="mb-3 text-[var(--primary,#102A43)]"
                />

                <h3 className="mb-2 text-sm font-semibold text-gray-900">
                    Need Bulk Packaging?
                </h3>

                <p className="mb-4 text-xs leading-relaxed text-gray-500">
                    Get customized packaging solutions for your business
                    requirements.
                </p>

                <Link
                    href="/contact-us"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary,#102A43)]"
                >
                    Contact Us
                    <ArrowUpRight size={15} />
                </Link>
            </div>
        </div>
    );

    return (
        <main className="min-h-screen bg-[#f8f9fb]">
            {/* Products Section */}
            <section className="mx-auto max-w-[1700px]  lg:py-2">
                <LandingHero />
                <GapFillerSizes />
                <Clientele />
                <Categories />
                <PromoBanners />
                <LandingAbout />
                <Testimonials />
            </section>

{/* Quick Enquiry Section - Full Width */}
<section className="w-full bg-[#F8FAFC] px-4 py-12 sm:px-8 lg:px-12 lg:py-20 xl:px-20">
    <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

        {/* Left: Text Content */}
        <div className="text-center text-[#102A43] lg:text-left">
            <span className="text-xs font-semibold uppercase tracking-[2px] text-[#B45309]">
                Get In Touch
            </span>

            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Ready to Source Packaging in Bulk?
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#F5A623] lg:mx-0" />

            <p className="mx-auto mt-5 max-w-2xl text-base font-semibold leading-relaxed text-[#102A43] lg:mx-0 lg:text-lg">
                Get in Touch with D Pack Today!
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-gray-600 lg:mx-0 lg:text-lg">
                Discuss your packaging requirements and request a quotation for your business.
            </p>
        </div>

        {/* Right: Form */}
        <div className="w-full rounded-2xl border border-gray-200 border-t-8 border-t-[#F5A623] bg-white p-5 shadow-xl sm:p-8">
                        {/* Form Header */}
                        <div className="mb-6 border-b border-gray-200 pb-5">
                            <h3 className="text-2xl font-bold text-[#102A43]">
                                Send Us Your Enquiry
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                Fill in your details and requirement below, and our team
                                will get in touch with you about pricing.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <input
                                type="text"
                                placeholder="Your Name *"
                                aria-label="Your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/30"
                            />

                            <input
                                type="tel"
                                placeholder="Mobile Number *"
                                aria-label="Mobile number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value.replace(/[^\d+]/g, "").slice(0, 13))}
                                required
                                maxLength={13}
                                className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/30"
                            />

                            <input
                                type="email"
                                placeholder="Email Address"
                                aria-label="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/30"
                            />

                            <input
                                type="text"
                                placeholder="Company Name"
                                aria-label="Company name"
                                value={company}
                                onChange={(e) => setCompany(e.target.value)}
                                className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/30"
                            />

                            <input
                                type="text"
                                placeholder="City / Delivery Location"
                                aria-label="City or delivery location"
                                value={place}
                                onChange={(e) => setPlace(e.target.value)}
                                className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/30 sm:col-span-2"
                            />

                            <textarea
                                rows={3}
                                placeholder="Your Requirement..."
                                aria-label="Your requirement"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full min-w-0 resize-none rounded-lg border border-gray-300 bg-white px-3 py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/30 sm:col-span-2"
                            />

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F5A623] px-4 py-4 text-sm font-bold uppercase tracking-wide text-[#102A43] transition hover:bg-[#102A43] hover:text-white disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
                            >
                                {loading ? "Sending..." : "Send Enquiry"}
                                <ArrowUpRight size={18} />
                            </button>
                        </form>

                        <p
                            role="status"
                            aria-live="polite"
                            className={`mt-4 text-center text-xs ${
                                !status
                                    ? "text-gray-500"
                                    : status.includes("successfully")
                                        ? "text-green-600"
                                        : status === "Sending..."
                                            ? "text-blue-600"
                                            : "text-red-600"
                            }`}
                        >
                            {status || "Your information is safe with us."}
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}