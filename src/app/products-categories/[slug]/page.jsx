import { cache } from "react";
import ProductsClient from "@/app/products/ProductsClient";
import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db/mongoose";
import Category from "@/lib/models/Category";

export const dynamic = "force-dynamic";

const SITE_URL = "https://dpackshop.com";
const CATEGORY_PATH = "/products-categories"; 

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

  return {
    title: { absolute: `${category.name} | D Pack Shop` },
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