import { FaCouch, FaIndustry, FaMicrochip, FaShoppingCart, FaWineGlassAlt } from "react-icons/fa";
import { GiRunningShoe } from "react-icons/gi";

const industries = [
  { name: "E-commerce & Logistics", icon: FaShoppingCart },
  { name: "Footwear Industry", icon: GiRunningShoe },
  { name: "Electronics Industry", icon: FaMicrochip },
  { name: "Furniture Industry", icon: FaCouch },
  { name: "Glass Products", icon: FaWineGlassAlt },
  { name: "Manufacturing Units", icon: FaIndustry },
];

export default function Industries() {
  return (
    <section aria-labelledby="industries-heading" className="w-full bg-[#F5F4EF] py-10 lg:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-7 lg:px-8">
        <div className="rounded-[20px] border border-[#E3E7E9] bg-white px-3 py-6 sm:px-7 sm:py-8">
          <h2
            id="industries-heading"
            className="mx-auto w-fit rounded-lg bg-[#123B5D] px-5 py-2.5 text-center text-[20px] font-black text-white sm:text-[28px]"
          >
            Industries We Serve
          </h2>

          <ul className="mt-7 grid grid-cols-3 gap-x-2 gap-y-6 sm:gap-x-5 lg:grid-cols-6">
            {industries.map(({ name, icon: Icon }) => (
              <li key={name} className="group flex min-w-0 flex-col items-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#123B5D] text-white transition duration-300 group-hover:-translate-y-1 group-hover:bg-[#F5A623] group-hover:text-[#123B5D] motion-reduce:transform-none sm:h-20 sm:w-20 lg:h-24 lg:w-24">
                  <Icon aria-hidden="true" className="h-[46%] w-[46%]" />
                </span>
                <span className="mt-3 max-w-[140px] text-[12px] font-bold leading-snug text-[#123B5D] sm:text-[15px]">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}