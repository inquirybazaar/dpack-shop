import AboutUs from "./AboutUs";

export const metadata = {
  title: "About D Pack – Packaging Solutions Manufacturer & Importer",
  description: "Learn about D Pack, a packaging solutions manufacturer and importer offering innovative protective packaging products for businesses across India.",
  alternates: {
    canonical: "https://www.dpackshop.com/about-us",
  },  
};

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F6F7F9] text-[#123B5D]">
      <AboutUs />
    </main>
  );
}