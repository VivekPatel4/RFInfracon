"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";

const Page = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  return (
    <div>
      <section className="bg-[var(--secondary-background)]">
        <div className="h-92 w-full py-16">
          <div className="w-full max-w-screen-2xl mx-auto">
            <div className="flex flex-col gap-4 lg:gap-2">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2">
                <div className="w-20 sm:w-24 md:w-40 h-px bg-[var(--primary-background)] border border-[var(--text-brand)]"></div>
                <h2 className="text-sm sm:text-base md:text-lg font-bold leading-relaxed text-[var(--text-brand)] -ml-0.5">
                  PEB
                </h2>
              </div>

              {/* Main Title */}
              <div className="ml-20 sm:ml-24 md:ml-40">
                <h1 className="text-2xl sm:text-4xl md:text-5xl max-w-[90%] md:max-w-[60%] font-bold leading-tight text-[var(--text-white)] mb-4 md:mb-5">
                  <span className="text-[var(--text-white)] ">PEB vs Conventional Construction: Which is Right for Your Project? </span>
                </h1>
                <p className="text-sm sm:text-base md:text-lg font-normal leading-relaxed text-[var(--text-white)] max-w-[90%] md:max-w-[50%]">
                  15 December 2025
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      <div className="w-full max-w-screen-2xl mx-auto p-6 md:p-16">
        <div className="flex flex-col lg:flex-row gap-6 mb-8 lg:gap-10 lg:mb-20">
          {/* Main Image */}
          <div className="flex-1 w-full h-76 sm:h-[25rem] md:h-[30rem] rounded-3xl overflow-hidden shadow-sm relative">
            <Image
              src="/Blog/BlogHeroImage.png"
              alt="PEB Warehouse"
              className="w-full h-full object-cover"
              width={1000}
              height={1000}
            />
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-1/3 flex flex-col gap-8">
            {/* Recent Articles */}
            <div className="bg-[var(--bg-tertiary)] p-8 rounded-3xl flex-1">
              <h3 className="text-xl font-bold mb-6">Recent Articles</h3>
              <ul className="space-y-4">
                {[
                  "PEB vs Conventional Construction",
                  "10 Critical Warehouse Design Tips",
                  "GMP-Compliant Facilities"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 group cursor-pointer transition-colors">
                    <span className="text-gray-600 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div className="bg-[var(--bg-tertiary)] p-8 rounded-3xl flex-1">
              <h3 className="text-xl font-bold mb-6">Categories</h3>
              <div className="flex flex-wrap gap-3">
                {["All", "PEB", "Industrial Sheds", "Warehouse", "Turnkey EPC"].map((cat) => (
                  <span key={cat} className="px-5 py-2.5 rounded-full text-sm font-medium text-black border border-black cursor-pointer transition-all hover:bg-black hover:text-white">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content Text */}
        <div className="space-y-10 relative">
          <div className="absolute inset-0 flex items-center justify-center -z-10 pointer-events-none">
            <Image
              src="/Blog/BDPBackground.png"
              alt=""
              className="w-full h-full object-contain"
              width={1000}
              height={1000}
            />
          </div>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold  mb-6">Introduction</h2>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold  mb-6">What is PEB Construction?</h2>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-8">Key Components of PEBs</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-3">1. Faster Construction</h3>
                <p className="text-gray-600 mb-3">PEB structures can be erected 30-50% faster than conventional buildings because:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Components are manufactured while site preparation occurs</li>
                  <li>Assembly requires less on-site labor</li>
                  <li>Standardized connections speed up erection</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg md:text-xl font-bold mb-3">2. Cost Efficiency</h3>
                <p className="text-gray-600 mb-3">Lower material costs due to optimized design</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Reduced labor requirements</li>
                  <li>Minimal construction waste</li>
                  <li>Lower foundation costs due to lighter structures</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg md:text-xl font-bold mb-3">3. Quality Control</h3>
                <p className="text-gray-600 mb-3">Factory-controlled manufacturing ensures consistent quality</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Precision cutting and drilling through CNC machines</li>
                  <li>Controlled welding environment</li>
                  <li>Pre-dispatch quality inspections</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Page;
