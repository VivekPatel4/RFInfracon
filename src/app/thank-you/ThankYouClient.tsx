"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Phone,
  ArrowRight,
  ShieldCheck,
  Clock,
  Home,
  FileCheck2,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function ThankYouClient() {
  const searchParams = useSearchParams();
  const source = searchParams.get("source") || "website";
  const service = searchParams.get("service") || "";
  const location = searchParams.get("location") || "";

  // Push conversion event to Google Tag Manager / GA4 dataLayer
  useEffect(() => {
    if (typeof window !== "undefined") {
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: "form_submission_success",
        form_source: source,
        form_service: service || undefined,
        form_location: location || undefined,
        timestamp: new Date().toISOString(),
      });
    }
  }, [source, service, location]);

  // Determine dynamic source display text
  const getSourceLabel = () => {
    switch (source) {
      case "contact-us":
        return "Contact Us Page";
      case "landing-page":
        return "PEB Landing Page";
      case "pebgujarat":
        return "PEB Gujarat Landing Page";
      case "services":
        return service ? `Service: ${service}` : "Services Page";
      case "service-location":
        return location ? `Location: ${location}` : "Service Location Page";
      default:
        return "Online Enquiry";
    }
  };

  // Determine customized description based on form source
  const getDescription = () => {
    if (source === "contact-us") {
      return "Thank you for reaching out to RF Infracon. Our team has received your enquiry and our technical specialist will get in touch with you within 24 business hours.";
    }
    if (source === "landing-page" || source === "pebgujarat") {
      return "Thank you for requesting an estimate. Our PEB engineering team has received your specifications and will connect with you shortly with a customized solution.";
    }
    if (source === "services") {
      return `Thank you for your enquiry regarding ${
        service || "our services"
      }. Our project specialists will review your requirements and share a detailed proposal with you.`;
    }
    if (source === "service-location") {
      return `Thank you for your enquiry for ${
        location || "our service location"
      }. Our regional project execution experts will contact you soon.`;
    }
    return "Thank you for contacting RF Infracon. Your submission has been received and our engineering team will get back to you shortly.";
  };

  return (
    <div className="w-full pt-36 sm:pt-44 md:pt-48 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden text-center p-6 sm:p-10 md:p-12 relative">
          {/* Top Decorative Gradient */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#ba2028] via-[#e53935] to-[#ba2028]" />

          {/* Success Animated Icon */}
          <div className="mx-auto w-20 h-20 sm:w-24 sm:h-24 bg-red-50 border-4 border-red-100 rounded-full flex items-center justify-center text-[#ba2028] mb-6 shadow-md animate-bounce-once">
            <CheckCircle2 className="w-12 h-12 sm:w-14 sm:h-14 stroke-[2.5]" />
          </div>

          {/* Source Tag Badge */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-red-50 text-[#ba2028] border border-red-200/80 mb-4">
            <FileCheck2 className="w-4 h-4" />
            <span>Enquiry Received • {getSourceLabel()}</span>
          </div>

          {/* Main Headings */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-play text-gray-900 mb-4 tracking-tight">
            Thank You!
          </h1>
          <p className="text-base sm:text-lg text-gray-600 font-opensans leading-relaxed max-w-xl mx-auto mb-8">
            {getDescription()}
          </p>

          {/* Direct Contact Banner (Urgent Requirement) */}
          <div className="bg-gray-50 border border-gray-200/80 rounded-2xl p-5 sm:p-6 mb-8 text-left">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold font-play text-gray-900 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#ba2028]" />
                  Need Immediate Assistance?
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-1 font-opensans">
                  Speak directly with our PEB engineering consultants right now.
                </p>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href="tel:+918866201010"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#ba2028] text-white rounded-xl text-xs sm:text-sm font-semibold hover:bg-[#a0181f] transition-all duration-200 shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/918866201010"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#25D366] text-white rounded-xl text-xs sm:text-sm font-semibold hover:bg-[#20b858] transition-all duration-200 shadow-sm"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Next Steps Section */}
          <div className="border-t border-gray-100 pt-8 mb-8 text-left">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 font-play mb-5 text-center">
              What Happens Next?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                <div className="w-8 h-8 rounded-full bg-red-100 text-[#ba2028] font-bold flex items-center justify-center mx-auto mb-2 text-sm">
                  1
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  Requirement Analysis
                </h3>
                <p className="text-xs text-gray-600">
                  Our engineers review your dimensions, location, and structural needs.
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                <div className="w-8 h-8 rounded-full bg-red-100 text-[#ba2028] font-bold flex items-center justify-center mx-auto mb-2 text-sm">
                  2
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  Expert Consultation
                </h3>
                <p className="text-xs text-gray-600">
                  We connect with you to discuss layout optimization and cost efficiency.
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                <div className="w-8 h-8 rounded-full bg-red-100 text-[#ba2028] font-bold flex items-center justify-center mx-auto mb-2 text-sm">
                  3
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  Tailored Proposal
                </h3>
                <p className="text-xs text-gray-600">
                  You receive a detailed techno-commercial estimate and timeline.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gray-900 text-white font-semibold text-sm hover:bg-gray-800 transition-colors shadow-sm"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gray-100 text-gray-800 font-semibold text-sm hover:bg-gray-200 transition-colors"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors"
            >
              <span>View Services</span>
            </Link>
          </div>

          {/* Trust Footnote */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-gray-500">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <span>Your information is strictly confidential and protected by RF Infracon.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
