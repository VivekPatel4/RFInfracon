"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  X,
  User,
  Building2,
  Phone,
  MapPin,
  Factory,
  Warehouse,
  Maximize2,
  Settings,
  Flag,
  Lightbulb,
  FileText,
  ClipboardCheck,
  Lock,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Layers,
  Sparkles,
  ShieldCheck,
  Check,
  ChevronDown,
} from "lucide-react";
import { CreateContact } from "@/axios/AxiosConfig";

interface FormData {
  name: string;
  company: string;
  phone: string;
  projectLocation: string;
  projectType: string;
  builtUpArea: string;
  customArea: string;
  projectStage: string;
}

const initialFormData: FormData = {
  name: "",
  company: "",
  phone: "",
  projectLocation: "",
  projectType: "",
  builtUpArea: "",
  customArea: "",
  projectStage: "",
};

const projectTypeOptions = [
  { id: "Factory", label: "Factory", icon: Factory },
  { id: "Warehouse", label: "Warehouse", icon: Warehouse },
  {
    id: "Industrial Shed",
    label: "Industrial Shed",
    icon: (props: { size?: number; className?: string }) => (
      <svg
        width={props.size || 18}
        height={props.size || 18}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={props.className}
      >
        <path d="M3 10L12 4l9 6v10H3V10z" />
        <path d="M9 20v-6h6v6" />
        <path d="M12 4v4" />
      </svg>
    ),
  },
  { id: "Expansion", label: "Expansion", icon: Maximize2 },
  { id: "Turnkey EPC", label: "Turnkey EPC", icon: Settings },
];

const builtUpAreaOptions = [
  "Below 10,000 sq. ft.",
  "10,000–25,000 sq. ft.",
  "25,000–50,000 sq. ft.",
  "50,000–100,000 sq. ft.",
  "Above 100,000 sq. ft.",
  "Not Decided Yet",
  "CUSTOM INPUT",
];

const projectStageOptions = [
  { id: "Planning", label: "Planning", icon: Lightbulb },
  { id: "Land Finalized", label: "Land Finalized", icon: MapPin },
  { id: "Drawing Available", label: "Drawing Available", icon: FileText },
  { id: "RFQ Ready", label: "RFQ Ready", icon: ClipboardCheck },
];

export default function ProjectReviewModal() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Open modal automatically after 20 seconds:
  // - Landing pages/hosts: always show after 20s (as before)
  // - Home page (/): show once per browser tab session after 20s
  // - All other pages: do not show
  useEffect(() => {
    if (pathname === "/thank-you") return;

    const hostname =
      typeof window !== "undefined" ? window.location.hostname : "";
    const landingPaths = ["/landing-page", "/pebgujarat"];
    const landingHosts = ["pebcompany.rfinfra.com", "pebgujarat.rfinfra.com"];

    const isLandingPage =
      landingPaths.includes(pathname) || landingHosts.includes(hostname);
    const isHomePage = pathname === "/" && !landingHosts.includes(hostname);

    if (isLandingPage) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 20000); // 20 seconds delay

      return () => clearTimeout(timer);
    }

    if (isHomePage) {
      const storageKey = "rf_home_project_review_shown";
      try {
        if (sessionStorage.getItem(storageKey) === "true") {
          return;
        }
      } catch {
        // Ignore sessionStorage errors
      }

      const timer = setTimeout(() => {
        try {
          sessionStorage.setItem(storageKey, "true");
        } catch {
          // Ignore sessionStorage errors
        }
        setIsOpen(true);
      }, 20000); // 20 seconds delay

      return () => clearTimeout(timer);
    }
  }, [pathname]);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (errorMessage) setErrorMessage("");
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.company.trim()) newErrors.company = "Company is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9+\s-]{8,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid phone number";
    }
    if (!formData.projectLocation.trim()) {
      newErrors.projectLocation = "Project location is required";
    }
    if (!formData.projectType) {
      newErrors.projectType = "Please select a project type";
    }
    if (!formData.builtUpArea) {
      newErrors.builtUpArea = "Please select an approximate area";
    } else if (
      formData.builtUpArea === "CUSTOM INPUT" &&
      !formData.customArea.trim()
    ) {
      newErrors.customArea = "Please enter your custom area";
    }
    if (!formData.projectStage) {
      newErrors.projectStage = "Please select a project stage";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const finalArea =
        formData.builtUpArea === "CUSTOM INPUT"
          ? formData.customArea.trim()
          : formData.builtUpArea;

      const formattedDetails = [
        `Company: ${formData.company.trim()}`,
        `Location: ${formData.projectLocation.trim()}`,
        `Project Type: ${formData.projectType}`,
        `Built-up Area: ${finalArea}`,
        `Project Stage: ${formData.projectStage}`,
      ].join(" | ");

      const response = await CreateContact({
        fullName: formData.name.trim(),
        company: formData.company.trim(),
        phoneNumber: formData.phone.trim(),
        email: "",
        projectLocation: formData.projectLocation.trim(),
        projectType: formData.projectType,
        builtUpArea: finalArea,
        projectStage: formData.projectStage,
        serviceRequired: formData.projectType || "Project Review",
        projectDetails: formattedDetails,
        source: "Project Review Popup",
      });

      if (response && (response.status === 200 || response.status === 201)) {
        setIsSuccess(true);
        setFormData(initialFormData);
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    } catch (error: any) {
      console.error("Project review submission error:", error);
      setErrorMessage(
        error?.response?.data?.message || "Failed to submit. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsSuccess(false);
    setErrorMessage("");
    setErrors({});
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity duration-300 animate-fadeIn"
        onClick={handleClose}
      />

      {/* Modal Card */}
      <div
        className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[620px] max-h-[92vh] flex flex-col overflow-hidden animate-modalZoomIn z-10 my-auto border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Gradient Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#ba2028] via-[#e53935] to-[#ba2028]" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          type="button"
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-900 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xs"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {/* Scrollable Content Container */}
        <div className="overflow-y-auto p-5 sm:p-7 custom-scrollbar">
          {isSuccess ? (
            <div className="py-10 px-4 text-center flex flex-col items-center justify-center space-y-4">
              <div className="w-16 h-16 bg-red-50 border-2 border-red-200 rounded-full flex items-center justify-center text-[#ba2028] shadow-sm animate-bounce-once">
                <CheckCircle2 size={36} />
              </div>
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
                  <Check size={13} /> Request Received
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-play text-gray-900 pt-2">
                  Thank You!
                </h3>
              </div>
              <p className="text-sm text-gray-600 font-opensans leading-relaxed max-w-sm">
                Your project review request has been received. Our PEB engineering experts will analyze your requirements and connect with you shortly.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-8 py-3 bg-[#ba2028] hover:bg-[#a0181f] text-white font-semibold rounded-xl transition-all duration-200 cursor-pointer shadow-lg shadow-red-600/20 text-sm"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="pr-8 mb-5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-50 border border-red-100 text-[#ba2028] text-[11px] font-semibold tracking-wide uppercase mb-2">
                  <Sparkles size={12} className="text-[#ba2028]" />
                  <span>Free Technical Review</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 font-play leading-tight">
                  Planning a Factory, Warehouse or{" "}
                  <span className="text-[#ba2028]">PEB Shed?</span>
                </h2>
                <p className="text-xs sm:text-[13px] text-gray-600 font-opensans leading-relaxed mt-1.5">
                  Get a free preliminary review of your project requirements before requesting quotations.
                </p>

                {/* Trust Perks Bar */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-3 pt-2.5 border-t border-gray-100 text-[11px] font-medium text-gray-600">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 size={13} className="text-green-600 shrink-0" />
                    100% Free Consultation
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="flex items-center gap-1">
                    <CheckCircle2 size={13} className="text-green-600 shrink-0" />
                    24h Expert Response
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="flex items-center gap-1">
                    <ShieldCheck size={13} className="text-blue-600 shrink-0" />
                    No Obligation
                  </span>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* 2-Column Grid for Personal & Company Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="flex items-center gap-1 text-xs font-semibold text-gray-700">
                      <User size={13} className="text-gray-400 shrink-0" />
                      <span>Full Name</span>
                      <span className="text-[#ba2028]">*</span>
                    </label>
                    <div
                      className={`relative rounded-xl border bg-gray-50/50 hover:bg-white transition-all ${
                        errors.name
                          ? "border-red-500 ring-2 ring-red-100 bg-red-50/20"
                          : "border-gray-200 focus-within:border-[#ba2028] focus-within:ring-2 focus-within:ring-[#ba2028]/15 focus-within:bg-white"
                      }`}
                    >
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none bg-transparent"
                      />
                    </div>
                    {errors.name && (
                      <p className="text-[11px] font-medium text-red-500 pl-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="flex items-center gap-1 text-xs font-semibold text-gray-700">
                      <Phone size={13} className="text-gray-400 shrink-0" />
                      <span>Phone Number</span>
                      <span className="text-[#ba2028]">*</span>
                    </label>
                    <div
                      className={`relative rounded-xl border bg-gray-50/50 hover:bg-white transition-all ${
                        errors.phone
                          ? "border-red-500 ring-2 ring-red-100 bg-red-50/20"
                          : "border-gray-200 focus-within:border-[#ba2028] focus-within:ring-2 focus-within:ring-[#ba2028]/15 focus-within:bg-white"
                      }`}
                    >
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="Enter mobile number"
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none bg-transparent"
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-[11px] font-medium text-red-500 pl-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Company */}
                  <div className="space-y-1">
                    <label className="flex items-center gap-1 text-xs font-semibold text-gray-700">
                      <Building2 size={13} className="text-gray-400 shrink-0" />
                      <span>Company Name</span>
                      <span className="text-[#ba2028]">*</span>
                    </label>
                    <div
                      className={`relative rounded-xl border bg-gray-50/50 hover:bg-white transition-all ${
                        errors.company
                          ? "border-red-500 ring-2 ring-red-100 bg-red-50/20"
                          : "border-gray-200 focus-within:border-[#ba2028] focus-within:ring-2 focus-within:ring-[#ba2028]/15 focus-within:bg-white"
                      }`}
                    >
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleChange("company", e.target.value)}
                        placeholder="Enter company name"
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none bg-transparent"
                      />
                    </div>
                    {errors.company && (
                      <p className="text-[11px] font-medium text-red-500 pl-1">
                        {errors.company}
                      </p>
                    )}
                  </div>

                  {/* Project Location */}
                  <div className="space-y-1">
                    <label className="flex items-center gap-1 text-xs font-semibold text-gray-700">
                      <MapPin size={13} className="text-gray-400 shrink-0" />
                      <span>Project Location</span>
                      <span className="text-[#ba2028]">*</span>
                    </label>
                    <div
                      className={`relative rounded-xl border bg-gray-50/50 hover:bg-white transition-all ${
                        errors.projectLocation
                          ? "border-red-500 ring-2 ring-red-100 bg-red-50/20"
                          : "border-gray-200 focus-within:border-[#ba2028] focus-within:ring-2 focus-within:ring-[#ba2028]/15 focus-within:bg-white"
                      }`}
                    >
                      <input
                        type="text"
                        value={formData.projectLocation}
                        onChange={(e) =>
                          handleChange("projectLocation", e.target.value)
                        }
                        placeholder="City, State (e.g. Ahmedabad, GJ)"
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none bg-transparent"
                      />
                    </div>
                    {errors.projectLocation && (
                      <p className="text-[11px] font-medium text-red-500 pl-1">
                        {errors.projectLocation}
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Type */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-1 text-xs font-semibold text-gray-700">
                      <Layers size={13} className="text-gray-400 shrink-0" />
                      <span>Project Type</span>
                      <span className="text-[#ba2028]">*</span>
                    </label>
                    <span className="text-[11px] text-gray-400">Select one</span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {projectTypeOptions.map((opt) => {
                      const IconComponent = opt.icon;
                      const isSelected = formData.projectType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleChange("projectType", opt.id)}
                          className={`relative flex flex-col items-center justify-center p-2.5 rounded-xl border transition-all duration-200 cursor-pointer text-center min-h-[68px] group ${
                            isSelected
                              ? "border-[#ba2028] bg-red-50/80 shadow-sm ring-1.5 ring-[#ba2028]"
                              : "border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50/50"
                          }`}
                        >
                          <IconComponent
                            size={18}
                            className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                              isSelected ? "text-[#ba2028]" : "text-gray-500"
                            }`}
                          />
                          <span
                            className={`text-[11px] font-medium leading-tight mt-1.5 line-clamp-2 ${
                              isSelected
                                ? "text-[#ba2028] font-bold"
                                : "text-gray-700"
                            }`}
                          >
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.projectType && (
                    <p className="text-[11px] font-medium text-red-500 pl-1">
                      {errors.projectType}
                    </p>
                  )}
                </div>

                {/* Approx. Built-up Area */}
                <div className="space-y-1">
                  <label className="flex items-center gap-1 text-xs font-semibold text-gray-700">
                    <Maximize2 size={13} className="text-gray-400 shrink-0" />
                    <span>Approx. Built-up Area</span>
                    <span className="text-[#ba2028]">*</span>
                  </label>
                  <div
                    className={`relative rounded-xl border bg-gray-50/50 hover:bg-white transition-all ${
                      errors.builtUpArea
                        ? "border-red-500 ring-2 ring-red-100 bg-red-50/20"
                        : "border-gray-200 focus-within:border-[#ba2028] focus-within:ring-2 focus-within:ring-[#ba2028]/15 focus-within:bg-white"
                    }`}
                  >
                    <select
                      value={formData.builtUpArea}
                      onChange={(e) => {
                        handleChange("builtUpArea", e.target.value);
                        if (
                          e.target.value !== "CUSTOM INPUT" &&
                          errors.customArea
                        ) {
                          setErrors((prev) => ({
                            ...prev,
                            customArea: undefined,
                          }));
                        }
                      }}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none bg-transparent cursor-pointer appearance-none pr-8"
                    >
                      <option value="" className="text-gray-400">
                        Approx. Built-Up Area *
                      </option>
                      {builtUpAreaOptions.map((opt) => (
                        <option key={opt} value={opt} className="text-gray-900">
                          {opt}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                      <ChevronDown size={16} />
                    </div>
                  </div>
                  {errors.builtUpArea && (
                    <p className="text-[11px] font-medium text-red-500 pl-1">
                      {errors.builtUpArea}
                    </p>
                  )}
                </div>

                {/* Conditional Custom Area Input */}
                {formData.builtUpArea === "CUSTOM INPUT" && (
                  <div className="space-y-1 animate-fadeIn">
                    <label className="flex items-center gap-1 text-xs font-semibold text-gray-700">
                      <span>Enter Custom Area</span>
                      <span className="text-[#ba2028]">*</span>
                    </label>
                    <div
                      className={`relative rounded-xl border bg-gray-50/50 hover:bg-white transition-all ${
                        errors.customArea
                          ? "border-red-500 ring-2 ring-red-100 bg-red-50/20"
                          : "border-gray-200 focus-within:border-[#ba2028] focus-within:ring-2 focus-within:ring-[#ba2028]/15 focus-within:bg-white"
                      }`}
                    >
                      <input
                        type="text"
                        value={formData.customArea}
                        onChange={(e) =>
                          handleChange("customArea", e.target.value)
                        }
                        placeholder="Enter Custom Area (e.g. 18,500 sq. ft.) *"
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none bg-transparent"
                      />
                    </div>
                    {errors.customArea && (
                      <p className="text-[11px] font-medium text-red-500 pl-1">
                        {errors.customArea}
                      </p>
                    )}
                  </div>
                )}

                {/* Project Stage */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-1 text-xs font-semibold text-gray-700">
                      <Flag size={13} className="text-gray-400 shrink-0" />
                      <span>Current Project Stage</span>
                      <span className="text-[#ba2028]">*</span>
                    </label>
                    <span className="text-[11px] text-gray-400">Select one</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {projectStageOptions.map((opt) => {
                      const IconComponent = opt.icon;
                      const isSelected = formData.projectStage === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleChange("projectStage", opt.id)}
                          className={`flex items-center gap-2 p-2.5 rounded-xl border transition-all duration-200 cursor-pointer text-left group ${
                            isSelected
                              ? "border-[#ba2028] bg-red-50/80 shadow-sm ring-1.5 ring-[#ba2028]"
                              : "border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50/50"
                          }`}
                        >
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? "bg-[#ba2028] text-white"
                                : "bg-gray-100 text-gray-600 group-hover:bg-gray-200"
                            }`}
                          >
                            <IconComponent size={14} />
                          </div>
                          <span
                            className={`text-[11px] font-medium leading-tight line-clamp-2 ${
                              isSelected
                                ? "text-[#ba2028] font-bold"
                                : "text-gray-700"
                            }`}
                          >
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.projectStage && (
                    <p className="text-[11px] font-medium text-red-500 pl-1">
                      {errors.projectStage}
                    </p>
                  )}
                </div>

                {/* Error Message */}
                {errorMessage && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs text-center font-medium">
                    {errorMessage}
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-5 bg-gradient-to-r from-[#ba2028] via-[#a81c23] to-[#8f151b] hover:from-[#a51a21] hover:to-[#7a1016] active:scale-[0.99] text-white font-play font-bold rounded-xl shadow-lg shadow-red-600/25 hover:shadow-red-600/35 transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer disabled:opacity-60 group"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>Submitting Your Review Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Get Free Project Review</span>
                        <ArrowRight
                          size={18}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                </div>

                {/* Trust Information */}
                <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 pt-0.5">
                  <Lock size={12} className="text-gray-400" />
                  <span>Your information is strictly confidential & protected.</span>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
