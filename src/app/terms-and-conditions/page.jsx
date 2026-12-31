import TermsAndConditions from "./TermsAndConditions";


export const metadata = {
  title: "Terms and Conditions | D Pack Shop",
  alternates: {
    canonical: "https://www.dpackshop.com/terms-and-conditions",
  },  
};

export default function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F6F7F9] text-[#123B5D]">
      <TermsAndConditions />
    </main>
  );
}