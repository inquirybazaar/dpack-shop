import { cache } from "react";
import ProductsClient from "@/app/products/ProductsClient";
import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db/mongoose";
import Category from "@/lib/models/Category";

export const dynamic = "force-dynamic";

const SITE_URL = "https://www.dpackshop.com";
const CATEGORY_PATH = "/products-categories";

// Keys must match the category slugs stored in the database
const META_DESCRIPTIONS = {
  "gap-filler":
    "Buy D Pack gap fillers to fill empty box space and stop products shifting in transit. Explore sizes for e-commerce and bulk packing. Shop online now!",
  "dunnage-bag":
    "Protect cargo with D Pack dunnage bags. Fill voids and reduce load shifting in containers and trucks. Explore PP and paper options. Order yours today!",
  "packaging-air-bags":
    "Shop packaging air bags for bottles, laptops and fragile items. D Pack offers multiple sizes for safer shipping and less damage. Order online today!",
  "air-column-rolls":
    "Wrap fragile products securely with D Pack air column rolls. Choose 440mm, 600mm, 780mm or 900mm widths for your packing needs. Shop rolls online!",
};

const getCategory = cache(async (slug) => {
  const normalizedSlug = decodeURIComponent(slug).trim().toLowerCase();

  await connectDB();

  return Category.findOne({ slug: normalizedSlug }).lean();
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = await getCategory(slug);

  if (!category) {
    notFound();
  }

  const description = META_DESCRIPTIONS[category.slug];

  return {
    title: { absolute: `${category.name} | D Pack Shop` },
    // Categories not listed above keep the description from the parent layout
    ...(description && { description }),
    alternates: {
      canonical: `${SITE_URL}${CATEGORY_PATH}/${encodeURIComponent(category.slug)}`,
    },
  };
}

export default async function ProductsCategoryPage({ params }) {
  const { slug } = await params;
  const category = await getCategory(slug);

  if (!category) {
    notFound();
  }

  return (
    <ProductsClient
      key={String(category._id)}
      initialCategory={category.name}
    />
  );
}