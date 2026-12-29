"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import InputField from "@/components/ui/InputField";
import { requestQuote } from "@/axios/AxiosConfig";
import { useAppSelector } from "@/store/hooks";
import {
  FiCheckCircle,
  FiArrowRight,
  FiPhoneCall,
  FiMapPin,
  FiLock,
  FiUploadCloud,
  FiFileText,
} from "react-icons/fi";
import { FaBuilding } from "react-icons/fa";

const ReCAPTCHA = dynamic(() => import("react-google-recaptcha"), {
  ssr: false,
});

const HeroSection = () => {
  const router = useRouter();
  const [showRecaptcha, setShowRecaptcha] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowRecaptcha(true), 3500);
    return () => clearTimeout(timer);
  }, []);

  const triggerRecaptcha = () => {
    if (!showRecaptcha) setShowRecaptcha(true);
  };

  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    phoneNumber: "",
    email: "",
    projectLocation: "",
    projectType: "",
    approxArea: "",
    customArea: "",
    projectDetails: "",
  });

  const [drawingFile, setDrawingFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | "";
    message: string;
  }>({ type: "", message: "" });

  const { contactInfo } = useAppSelector((state) => state.contactInfo);
  const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

  const [errors, setErrors] = useState<{ [key: string]: string }>({
    fullName: "",
    phoneNumber: "",
    email: "",
    projectLocation: "",
    projectType: "",
    approxArea: "",
    customArea: "",
    captcha: "",
  });
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const formRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isBouncing, setIsBouncing] = useState(false);

  const handleRecaptchaChange = (token: string | null) => {
    setCaptchaToken(token);
    if (token) {
      setErrors((prev) => ({ ...prev, captcha: "" }));
    }
  };

  const handleGetFreeQuote = (e: React.MouseEvent) => {
    e.preventDefault();
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      setIsBouncing(false);
      setTimeout(() => {
        setIsBouncing(true);
        setTimeout(() => setIsBouncing(false), 1000);
      }, 10);
    }

    if (nameInputRef.current) {
      nameInputRef.current.focus({ preventScroll: true });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setDrawingFile(null);
      setFileError("");
      return;
    }

    // Check if file is a video
    if (
      file.type.startsWith("video/") ||
      /\.(mp4|avi|mov|wmv|mkv|flv|webm)$/i.test(file.name)
    ) {
      setDrawingFile(null);
      setFileError(
        "Video files are not allowed. Please upload drawing documents (PDF, DWG, DXF, images, archives).",
      );
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setFileError("");
    setDrawingFile(file);
  };

  const validate = () => {
    const tempErrors: { [key: string]: string } = {
      fullName: "",
      phoneNumber: "",
      email: "",
      projectLocation: "",
      projectType: "",
      approxArea: "",
      customArea: "",
      captcha: "",
    };
    let isValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.fullName.trim()) {
      tempErrors.fullName = "Full Name is required";
      isValid = false;
    }
    if (!formData.phoneNumber.trim()) {
      tempErrors.phoneNumber = "Phone No. is required";
      isValid = false;
    }
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Invalid email format";
      isValid = false;
    }
    if (!formData.projectLocation.trim()) {
      tempErrors.projectLocation = "Project location is required";
      isValid = false;
    }
    if (!formData.projectType) {
      tempErrors.projectType = "Please select a project type";
      isValid = false;
    }
    if (!formData.approxArea) {
      tempErrors.approxArea = "Please select an approximate area";
      isValid = false;
    }
    if (formData.approxArea === "CUSTOM INPUT" && !formData.customArea.trim()) {
      tempErrors.customArea = "Please enter your custom area";
      isValid = false;
    }
    if (fileError) {
      isValid = false;
    }

    if (!captchaToken) {
      tempErrors.captcha = "Please complete the reCAPTCHA";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    setStatus({ type: "", message: "" });

    const areaDisplay =
      formData.approxArea === "CUSTOM INPUT"
        ? `${formData.customArea.trim()} (Custom Input)`
        : formData.approxArea;

    const formattedProjectDetails = `
Company Name: ${formData.companyName.trim() || "N/A"}
Project Location: ${formData.projectLocation.trim()}
Project Type: ${formData.projectType}
Approximate Built-Up Area: ${areaDisplay}
Uploaded Drawing/File: ${drawingFile ? drawingFile.name : "None"}
Requirement Details: ${formData.projectDetails.trim() || "None"}
`.trim();

    try {
      const response = await requestQuote({
        fullName: formData.fullName,
        phoneNumber: formData.phoneNumber,
        email: formData.email,
        projectDetails: formattedProjectDetails,
        source: "Pebgujarat Page",
      });

      if (response.status === 201) {
        setFormData({
          fullName: "",
          companyName: "",
          phoneNumber: "",
          email: "",
          projectLocation: "",
          projectType: "",
          approxArea: "",
          customArea: "",
          projectDetails: "",
        });
        setDrawingFile(null);
        setFileError("");
        if (fileInputRef.current) fileInputRef.current.value = "";
        router.push("/thank-you?source=pebgujarat");
      } else {
        setStatus({
          type: "error",
          message: response.data?.message || "Something went wrong.",
        });
      }
    } catch (error: any) {
      console.error("Error submitting form:", error);
      const errorMessage =
        error?.response?.data?.message ||
        "Failed to send request. Please try again.";
      setStatus({ type: "error", message: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative w-full flex flex-col justify-center p-6 md:p-12 text-(--text-white) overflow-hidden isolate">
      {/* Background Image Preloaded for LCP */}
      <Image
        src="/landing-page/banner.jpg"
        alt="PEB Gujarat Hero Banner"
        fill
        priority
        quality={75}
        sizes="100vw"
        className="object-cover object-center -z-20 pointer-events-none"
      />

      {/* Dark Gradient Overlay */}
      <div
        className="absolute inset-0 -z-10 opacity-90"
        style={{
          background:
            "linear-gradient(121.87deg, #000000 16.23%, #000000 44%, #492626 69.2%, #BA2028 94.72%)",
        }}
      ></div>

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none bg-size-[50px_50px]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
          `,
        }}
      ></div>

      <div className="mb-6">
        <Link suppressHydrationWarning href="https://rfinfra.com/">
          <Image
            unoptimized
            src="/landing-page/white-logo.png"
            alt="RF Infracon Logo"
            width={200}
            height={50}
            className="object-cover"
            priority
          />
        </Link>
      </div>

      <div className="flex justify-between items-start max-w-[1790px] w-full mx-auto gap-12 lg:gap-16 max-lg:flex-col max-lg:items-center">
        {/* Left Content Column */}
        <div className="flex-1 w-full">
          {/* Top Tag Kicker */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-(--button-bg-primary)/20 border border-(--button-bg-primary)/40 text-(--button-bg-primary) font-semibold text-xs sm:text-sm tracking-wider uppercase mb-4">
            <span>PEB DESIGN</span>
            <span>•</span>
            <span>STEEL FABRICATION</span>
            <span>•</span>
            <span>TURNKEY ERECTION</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-play text-3xl sm:text-4xl lg:text-[2.6rem] xl:text-[3rem] leading-tight font-bold uppercase mb-4">
            <span className="text-(--text-white) block">
              PEB Structure Manufacturing Company for
            </span>
            <span className="text-(--text-brand) block mt-1">
              Factory, Warehouse & Industrial Projects
            </span>
          </h1>

          {/* Subheadline */}
          <p className="font-opensans text-white/90 text-base sm:text-lg font-semibold mb-4 leading-snug">
            Pre-Engineered Steel Buildings for Factories, Warehouses &
            Industrial Infrastructure Across Gujarat
          </p>

          {/* Description Paragraphs */}
          <div className="font-opensans text-white/80 text-sm sm:text-base leading-relaxed space-y-3 mb-6">
            <p>
              Ridhish Factory Infracon is a PEB structure manufacturer based in
              Ahmedabad providing custom pre-engineered steel buildings for
              factories, warehouses, logistics facilities, manufacturing units
              and industrial expansion projects across Gujarat.
            </p>
            <p>
              From structural planning and PEB fabrication to roofing, cladding,
              and on-site erection, we deliver coordinated industrial
              construction based on your building dimensions, machinery layout,
              crane requirements, ventilation needs, and future expansion plans.
            </p>
            <p>
              Whether you require a new factory building, warehouse structure,
              production shed, or business expansion facility, our PEB solutions
              are planned around real operational requirements, not only
              standard drawings.
            </p>
          </div>

          {/* Hero Highlights */}
          <div className="mb-8 bg-white/5 border border-white/10 backdrop-blur-xs rounded-xl p-4 sm:p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-(--text-brand) mb-3 font-opensans">
              Hero Highlights
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                "Custom PEB design and structural planning",
                "In-house structural steel fabrication",
                "Factory, warehouse, and industrial shed execution",
                "Turnkey coordination from requirement review to handover",
              ].map((highlight, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-xs sm:text-sm text-white/90 font-opensans font-medium"
                >
                  <FiCheckCircle className="text-(--text-brand) shrink-0 text-base" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Button Bar */}
          <div className="flex flex-nowrap gap-3 items-center mb-8 overflow-x-auto">
            <button
              onClick={handleGetFreeQuote}
              className="px-6 py-3.5 text-sm sm:text-xs font-opensans font-bold rounded-lg uppercase bg-(--button-bg-primary) text-white transition-all hover:bg-[#d32f2f] cursor-pointer inline-flex items-center justify-center gap-2 shadow-lg shadow-red-900/30"
            >
              <span>Get Preliminary PEB Budget</span>
              <FiArrowRight size={18} />
            </button>

            <Link
              href="/projects"
              className="px-6 py-3.5 text-sm sm:text-xs font-opensans font-semibold rounded-lg uppercase border border-white/60 bg-white/10 backdrop-blur-xs text-white transition-all hover:bg-white hover:text-black inline-flex items-center justify-center gap-2"
            >
              <span>View Real PEB Projects</span>
            </Link>

            <Link
              href={`tel:${info?.phoneNumber || "+918866201010"}`}
              className="px-6 py-3.5 text-sm sm:text-xs font-opensans font-semibold rounded-lg uppercase border border-white/60 bg-white/10 backdrop-blur-xs text-white transition-all hover:bg-white hover:text-black inline-flex items-center justify-center gap-2"
            >
              <FiPhoneCall size={18} className="text-(--text-brand)" />
              <span>Call PEB Project Team</span>
            </Link>
          </div>

          {/* Trust Footer Badges */}
          <div className="pt-6 border-t border-white/15 flex flex-nowrap gap-x-6 gap-y-2 text-xs sm:text-sm text-white/80 font-opensans overflow-x-auto">
            <div className="flex items-center gap-2 sm:text-xs">
              <FaBuilding className="text-(--text-brand)" />
              <span>Ahmedabad Corporate Office</span>
            </div>
            <span className="hidden sm:inline text-white/30">|</span>
            <div className="flex items-center gap-2 sm:text-xs">
              <FaBuilding className="text-(--text-brand)" />
              <span>Gujarat Manufacturing Facility</span>
            </div>
            <span className="hidden sm:inline text-white/30">|</span>
            <div className="flex items-center gap-2 sm:text-xs">
              <FiMapPin className="text-(--text-brand)" />
              <span>Industrial PEB Projects Across Gujarat</span>
            </div>
          </div>
        </div>

        {/* Right Form Card Column */}
        <div className="flex-none w-full max-w-[640px] z-10">
          <div
            id="quote-form-section"
            ref={formRef}
            className={`bg-white text-gray-900 p-6 sm:p-8 rounded-2xl shadow-2xl border border-gray-100 ${
              isBouncing ? "animate-bounce-once" : ""
            }`}
          >
            <div className="text-center mb-6">
              <h2 className="text-gray-900 font-play text-2xl sm:text-3xl font-bold mb-2">
                Planning a PEB Project?
              </h2>
              <p className="text-gray-600 font-opensans text-xs sm:text-sm leading-relaxed">
                Share your project location, approximate area and intended use.
                Our team will review your requirements and contact you to
                discuss the suitable structural system, preliminary project
                scope and major budget considerations.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              onFocusCapture={triggerRecaptcha}
              className="flex flex-col gap-3.5"
              noValidate
            >
              {/* Row 1: Full Name & Company Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <InputField
                    ref={nameInputRef}
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Full Name *"
                    className="w-full p-2.5 border border-gray-300 rounded-lg font-opensans text-gray-900 text-sm transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                    onInput={(e: any) => {
                      e.target.value = e.target.value.replace(
                        /[^a-zA-Z\s]/g,
                        "",
                      );
                    }}
                  />
                  {errors.fullName && (
                    <p className="text-left text-red-500 test-xs mt-0.5">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <InputField
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Company Name"
                    className="w-full p-2.5 border border-gray-300 rounded-lg font-opensans text-gray-900 text-sm transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                  />
                </div>
              </div>

              {/* Row 2: Phone Number & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <InputField
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    maxLength={15}
                    onWheel={(e) => (e.target as HTMLInputElement).blur()}
                    placeholder="Mobile / WhatsApp Number *"
                    className="w-full p-2.5 border border-gray-300 rounded-lg font-opensans text-gray-900 text-sm transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                    onInput={(e: any) => {
                      const target = e.target as HTMLInputElement;
                      target.value = target.value.replace(/[^0-9+]/g, "");
                      if ((target.value.match(/\+/g) || []).length > 1) {
                        target.value = target.value.replace(
                          /\+/g,
                          (match, offset) =>
                            offset === target.value.indexOf("+") ? "+" : "",
                        );
                      }
                    }}
                  />
                  {errors.phoneNumber && (
                    <p className="text-left text-red-500 test-xs mt-0.5">
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>

                <div>
                  <InputField
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address *"
                    className="w-full p-2.5 border border-gray-300 rounded-lg font-opensans text-gray-900 text-sm transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                  />
                  {errors.email && (
                    <p className="text-left text-red-500 test-xs mt-0.5">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 3: Project Location */}
              <div>
                <InputField
                  type="text"
                  name="projectLocation"
                  value={formData.projectLocation}
                  onChange={handleChange}
                  placeholder="Project Location (e.g. Sanand, Ahmedabad) *"
                  className="w-full p-2.5 border border-gray-300 rounded-lg font-opensans text-gray-900 text-sm transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                />
                {errors.projectLocation && (
                  <p className="text-left text-red-500 test-xs mt-0.5">
                    {errors.projectLocation}
                  </p>
                )}
              </div>

              {/* Row 4: Project Type & Approximate Area */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full p-2.5 border border-gray-300 rounded-lg font-opensans text-gray-900 text-sm transition-colors focus:outline-none focus:border-(--button-bg-primary) bg-white cursor-pointer"
                  >
                    <option value="">Project Type *</option>
                    <option value="Factory PEB Building">
                      Factory PEB Building
                    </option>
                    <option value="PEB Warehouse">PEB Warehouse</option>
                    <option value="Industrial Shed">Industrial Shed</option>
                    <option value="Factory Expansion">Factory Expansion</option>
                    <option value="Structural Steel Fabrication">
                      Structural Steel Fabrication
                    </option>
                    <option value="Turnkey Industrial Project">
                      Turnkey Industrial Project
                    </option>
                    <option value="Other Requirement">Other Requirement</option>
                  </select>
                  {errors.projectType && (
                    <p className="text-left text-red-500 test-xs mt-0.5">
                      {errors.projectType}
                    </p>
                  )}
                </div>

                <div>
                  <select
                    name="approxArea"
                    value={formData.approxArea}
                    onChange={handleChange}
                    className="w-full p-2.5 border border-gray-300 rounded-lg font-opensans text-gray-900 text-sm transition-colors focus:outline-none focus:border-(--button-bg-primary) bg-white cursor-pointer"
                  >
                    <option value="">Approx. Built-Up Area *</option>
                    <option value="Below 10,000 sq. ft.">
                      Below 10,000 sq. ft.
                    </option>
                    <option value="10,000–25,000 sq. ft.">
                      10,000–25,000 sq. ft.
                    </option>
                    <option value="25,000–50,000 sq. ft.">
                      25,000–50,000 sq. ft.
                    </option>
                    <option value="50,000–100,000 sq. ft.">
                      50,000–100,000 sq. ft.
                    </option>
                    <option value="Above 100,000 sq. ft.">
                      Above 100,000 sq. ft.
                    </option>
                    <option value="Not Decided Yet">Not Decided Yet</option>
                    <option value="CUSTOM INPUT">CUSTOM INPUT</option>
                  </select>
                  {errors.approxArea && (
                    <p className="text-left text-red-500 test-xs mt-0.5">
                      {errors.approxArea}
                    </p>
                  )}
                </div>
              </div>

              {/* Conditional Row: Custom Area Input */}
              {formData.approxArea === "CUSTOM INPUT" && (
                <div className="animate-fadeIn">
                  <InputField
                    type="text"
                    name="customArea"
                    value={formData.customArea}
                    onChange={handleChange}
                    placeholder="Enter Custom Area (e.g. 18,500 sq. ft.) *"
                    className="w-full p-2.5 border border-blue-400 bg-blue-50/20 rounded-lg font-opensans text-gray-900 text-sm transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                  />
                  {errors.customArea && (
                    <p className="text-left text-red-500 test-xs mt-0.5">
                      {errors.customArea}
                    </p>
                  )}
                </div>
              )}

              {/* Row 5: Project Details Textarea */}
              <div>
                <textarea
                  name="projectDetails"
                  value={formData.projectDetails}
                  onChange={handleChange}
                  placeholder="Project Details (Optional) - Tell us about your requirement, span, height, cranes, timeline or any other details."
                  className="w-full p-2.5 border border-gray-300 rounded-lg font-opensans text-gray-900 transition-colors focus:outline-none focus:border-(--button-bg-primary) resize-y text-xs sm:text-sm"
                  rows={2}
                ></textarea>
              </div>

              {/* Row 6: Optional Drawing Upload (No Videos) */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1 font-opensans">
                  Upload Drawing / Document (Optional)
                </label>
                <div className="relative flex items-center gap-2 p-2 border border-dashed border-gray-300 rounded-lg bg-gray-50/50 hover:bg-gray-50 transition-colors">
                  <FiUploadCloud
                    size={20}
                    className="text-gray-500 shrink-0 ml-1"
                  />
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.dwg,.dxf,.doc,.docx,.zip,.rar,.png,.jpg,.jpeg"
                    className="w-full text-xs text-gray-600 file:mr-2 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-(--button-bg-primary)/10 file:text-(--button-bg-primary) hover:file:bg-(--button-bg-primary)/20 cursor-pointer"
                  />
                </div>
                <p className="text-[10px] text-gray-400 mt-1 font-opensans">
                  Accepted: PDF, DWG, DXF, DOC, ZIP, PNG, JPG (Videos are not
                  allowed)
                </p>
                {fileError && (
                  <p className="text-left text-red-500 test-xs mt-0.5">
                    {fileError}
                  </p>
                )}
                {drawingFile && (
                  <div className="flex items-center gap-1.5 text-xs text-green-700 mt-1 font-medium">
                    <FiFileText size={14} />
                    <span className="truncate">{drawingFile.name}</span>
                  </div>
                )}
              </div>

              {/* reCAPTCHA */}
              <div className="my-1">
                <div className="transform origin-top-left scale-[0.82] sm:scale-100 min-h-[78px]">
                  {showRecaptcha ? (
                    <ReCAPTCHA
                      sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
                      onChange={handleRecaptchaChange}
                    />
                  ) : (
                    <div className="w-[304px] h-[78px] bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-400 font-opensans">
                      Security Check
                    </div>
                  )}
                  {errors.captcha && (
                    <p className="text-left text-red-500 test-xs mt-0.5">
                      {errors.captcha}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full p-3.5 bg-(--button-bg-primary) text-white border-none rounded-lg text-sm sm:text-base font-bold uppercase cursor-pointer transition-all hover:bg-[#d32f2f] shadow-md flex items-center justify-center gap-2 ${
                  loading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                <span>
                  {loading ? "Sending..." : "Review My PEB Requirement"}
                </span>
                <FiArrowRight size={18} />
              </button>

              {/* Privacy Text */}
              <div className="flex items-center justify-center gap-1.5 text-center test-xs text-gray-500 font-opensans">
                <FiLock className="text-gray-400 shrink-0" />
                <span>
                  Your details will be used only to understand and respond to
                  your industrial project enquiry.
                </span>
              </div>

              {status.message && (
                <div
                  className={`mt-1 text-center text-sm font-medium ${
                    status.type === "success"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {status.message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
