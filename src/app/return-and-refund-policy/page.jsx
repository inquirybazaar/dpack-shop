import ReturnRefundPolicy from "./ReturnRefundPolicy";


export const metadata = {
  title: "Return and Refund Policy | D Pack Shop",
  alternates: {
    canonical: "https://www.dpackshop.com/return-and-refund-policy",
  },  
};

export default function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F6F7F9] text-[#123B5D]">
      <ReturnRefundPolicy />
    </main>
  );
}