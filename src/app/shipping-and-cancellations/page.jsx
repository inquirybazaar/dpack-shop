import ShippingCancellationsPolicy from "./ShippingCancellationsPolicy";


export const metadata = {
  title: "Shipping and Cancellation Policy | D Pack Shop",
  alternates: {
    canonical: "https://www.dpackshop.com/shipping-and-cancellations",
  },  
};

export default function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F6F7F9] text-[#123B5D]">
      <ShippingCancellationsPolicy />
    </main>
  );
}