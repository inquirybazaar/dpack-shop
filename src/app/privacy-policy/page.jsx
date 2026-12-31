import PrivacyPolicy from "./PrivacyPolicy";

export const metadata = {
  title: "Privacy Policy | D Pack Shop",
  alternates: {
    canonical: "https://www.dpackshop.com/privacy-policy",
  },  
};

export default function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F6F7F9] text-[#123B5D]">
      <PrivacyPolicy />
    </main>
  );
}