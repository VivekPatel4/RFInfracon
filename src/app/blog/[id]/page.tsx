"use client";

import Banner from "@/components/ui/Banner";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { FiCalendar } from "react-icons/fi";

const Page = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  return (
    <div>
      <Banner backgroundImage="/Blog/Banner2.svg" breadcrumb="Blog" startIcon={<FiCalendar />} children={<h1>PEB vs Conventional Construction: Which is Right for Your Project?</h1>} description="15 December 2025" />

      <div className="w-full max-w-screen-2xl mx-auto p-6 md:p-16">
        <div className="flex flex-col lg:flex-row gap-6 mb-8 lg:gap-10 lg:mb-20">
          {/* Main Image */}
          <div className="flex-1 w-full h-76 sm:h-100 md:h-120 rounded-3xl overflow-hidden shadow-sm relative">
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
            <div className="bg-(--bg-tertiary) p-8 rounded-3xl flex-1">
              <h3 className="text-xl font-bold mb-6">Recent Articles</h3>
              <ul className="space-y-4">
                {[
                  "PEB vs Conventional Construction",
                  "10 Critical Warehouse Design Tips",
                  "GMP-Compliant Facilities"
                ].map((item, i) => (
                  <li key={i} className="flex font-opensans items-start gap-3 group cursor-pointer transition-colors">
                    <span className="text-gray-600 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div className="bg-(--bg-tertiary) p-8 rounded-3xl flex-1">
              <h3 className="text-xl font-bold mb-6">Categories</h3>
              <div className="flex flex-wrap gap-3">
                {["All", "PEB", "Industrial Sheds", "Warehouse", "Turnkey EPC"].map((cat) => (
                  <span key={cat} className="px-5 py-2.5 rounded-full font-opensans text-sm font-medium text-black border border-(--border-primary) cursor-pointer transition-all hover:bg-black hover:text-white">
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
              alt="background"
              className="w-full h-full object-contain"
              width={1000}
              height={1000}
            />
          </div>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold  mb-6">Introduction</h2>
            <p className="text-gray-600 font-opensans leading-relaxed text-base md:text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold  mb-6">What is PEB Construction?</h2>
            <p className="text-gray-600 leading-relaxed font-opensans text-base md:text-lg">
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
