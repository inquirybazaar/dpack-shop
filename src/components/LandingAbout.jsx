import Image from "next/image";

export default function LandingAbout() {
  return (
    <section className="w-full overflow-hidden bg-white [background-size:18px_18px]">
      <div className="mx-auto grid max-w-[1640px] grid-cols-1 items-center gap-5 md:gap-14 px-5 py-6 md:py-12 sm:px-8 md:grid-cols-2 md:gap-20">
        <div className="relative m-[22px]">
          <span className="absolute -left-[22px] -top-[22px] h-[108px] w-[108px] border-l-2 border-t-2 border-[#F5A623]" />
          <span className="absolute -bottom-[22px] -right-[22px] h-[108px] w-[108px] border-b-2 border-r-2 border-[#F5A623]" />

          <div className="relative aspect-[6/5] border-[9px] border-[#0A1B35]">
            <Image
              src="https://pub-6773b48348124a078cb55322f384ad44.r2.dev/dpack/products/3d7fb175-342c-4c19-a033-4b6ef15f3155"
              alt="DPack dunnage air bags"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-fill"
              unoptimized
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0A1B35]/90 to-transparent" />

            <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8">
              <p className="text-[32px] font-black leading-none text-white sm:text-[50px]">DPACK</p>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.24em] text-white/65 sm:text-[16px]">
                Protective Packaging
              </p>
            </div>
          </div>
        </div>

        {/* Right: content */}
        <div>
          <p className="flex items-center gap-3 text-[15px] font-extrabold uppercase tracking-[0.24em] text-[#D98E04]">
            <span className="h-[3px] w-11 bg-[#F5A623]" />
            Who we are
          </p>

          <h2 className="mt-3 md:mt-6 text-[56px] font-bold leading-[0.9] tracking-[-0.02em] text-[#0A1B35] sm:text-[84px]">
            About
          
            <span className="text-[#F5A623]"> DPack.</span>
          </h2>

          <div className="mt-3 md:mt-10 max-w-[660px] space-y-2 md:space-y-5 text-[15px] leading-6 md:leading-8 text-[#5B6675] sm:text-[18px]">
            <p className="font-semibold">
              DPack is focused on providing dependable packaging solutions for businesses that need
              to protect products during handling, storage and transportation.
            </p>
            <p className="font-semibold">
              Our product range includes protective air packaging, dunnage solutions, packaging
              bags, gap fillers and other practical packaging products.
            </p>
            <p className="font-semibold">
              We believe packaging should not only protect a product, but should also make the
              packing process easier, faster and more efficient.
            </p>
          </div>

          <div className="mt-5 md:mt-10 grid grid-cols-3 divide-x divide-[#DADDE2] border-y border-[#DADDE2]">
            <div className="py-5">
              <p className="text-[30px] font-black text-[#0A1B35] sm:text-[40px]">01</p>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8591A0] sm:text-[15px]">
                Protection
              </p>
            </div>
            <div className="py-5 pl-4">
              <p className="text-[30px] font-black text-[#0A1B35] sm:text-[40px]">05+</p>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8591A0] sm:text-[15px]">
                Solutions
              </p>
            </div>
            <div className="py-5 pl-4">
              <p className="text-[30px] font-black text-[#0A1B35] sm:text-[40px]">PAN</p>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8591A0] sm:text-[15px]">
                Reach
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#8591A0] sm:text-[15px]">
            <span className="h-px w-[54px] shrink-0 bg-[#B5BCC5]" />
            <p>Packaging • Protection • Performance</p>
          </div>
        </div>
      </div>
    </section>
  );
}