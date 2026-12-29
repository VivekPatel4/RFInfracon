"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Layers,
  Settings,
  ShieldCheck,
  Truck,
  Building2,
  Users,
} from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";

const getWorkflowStepIcon = (stepName: string, index: number) => {
  const lower = stepName.toLowerCase();
  if (lower.includes("require") || lower.includes("plan")) return FileText;
  if (lower.includes("design") || lower.includes("engineer")) return Layers;
  if (lower.includes("fabricat") || lower.includes("manufactur")) return Settings;
  if (lower.includes("qualit") || lower.includes("check") || lower.includes("inspect")) return ShieldCheck;
  if (lower.includes("transport") || lower.includes("logist") || lower.includes("deliver")) return Truck;
  if (lower.includes("erect") || lower.includes("site") || lower.includes("construct")) return Building2;
  if (lower.includes("coordinat") || lower.includes("handover") || lower.includes("manag")) return Users;

  const fallbackIcons = [FileText, Layers, Settings, ShieldCheck, Truck, Building2, Users];
  return fallbackIcons[index % fallbackIcons.length];
};
import InputField from "@/components/ui/InputField";
import { requestQuote } from "@/axios/AxiosConfig";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface ContentSection {
  title: string;
  description: string[];
  btn?: string;
  btnLink?: string;
  btnTitle?: string;
}

interface ServiceDetailContentProps {
  serviceName: string;
  // subTitle?: string;
  description: string;
  textDescription?: string[];
  images: string[];
  content?: ContentSection[];
  btn?: string;
  btnLink?: string;
  btnTitle?: string;
  h2Title?: string;
}

const ServiceDetailContentSection: React.FC<ServiceDetailContentProps> = ({
  serviceName,
  // subTitle,
  description,
  textDescription,
  images,
  content,
  btn,
  btnLink,
  btnTitle,
  h2Title,
}) => {
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handlePrev = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    projectDetails: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | "";
    message: string;
  }>({ type: "", message: "" });

  const [errors, setErrors] = useState<{ [key: string]: string }>({
    fullName: "",
    phoneNumber: "",
    email: "",
    projectDetails: "",
    captcha: "",
  });
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleRecaptchaChange = (token: string | null) => {
    setCaptchaToken(token);
    if (token) {
      setErrors((prev) => ({ ...prev, captcha: "" }));
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const tempErrors = {
      fullName: "",
      phoneNumber: "",
      email: "",
      projectDetails: "",
      captcha: "",
    };
    let isValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.fullName.trim()) {
      tempErrors.fullName = "Name is required";
      isValid = false;
    }
    if (!formData.phoneNumber.trim()) {
      tempErrors.phoneNumber = "Mobile / WhatsApp No. is required";
      isValid = false;
    }
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Invalid email format";
      isValid = false;
    }
    if (!formData.projectDetails.trim()) {
      tempErrors.projectDetails = "Requirement is required";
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

    try {
      const response = await requestQuote({
        ...formData,
        source: `Service - ${serviceName}`,
      });

      if (response.status === 201) {
        setFormData({
          fullName: "",
          phoneNumber: "",
          email: "",
          projectDetails: "",
        });
        setCaptchaToken(null);
        recaptchaRef.current?.reset();
        const query = new URLSearchParams({
          source: "services",
          service: serviceName || "",
        }).toString();
        router.push(`/thank-you?${query}`);
      } else {
        setStatus({
          type: "error",
          message: response.data?.message || "Something went wrong.",
        });
      }
    } catch (error: unknown) {
      console.error("Error submitting form:", error);
      const errResponse = error as {
        response?: { data?: { message?: string } };
      };
      const errorMessage =
        errResponse?.response?.data?.message ||
        "Failed to send request. Please try again.";
      setStatus({ type: "error", message: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="w-full bg-fill bg-center bg-no-repeat py-8 sm:py-12 md:py-16 lg:py-17.5"
      style={{ backgroundImage: "url('/Service/Service-details-bg1.png')" }}
    >
      <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col xl:flex-row gap-6 sm:gap-8 xl:gap-17.5 items-start mb-12 sm:mb-16">
          <div className="w-full xl:w-1/2 relative">
            <div className="hidden xl:block absolute right-[-8px] top-[-8px] w-158 h-128 border border-[#CFCFCF] rounded-[3.125rem] z-0"></div>
            <div className="relative w-full h-64 sm:h-80 md:h-100 lg:h-112 xl:w-154 xl:h-124 rounded-2xl sm:rounded-3xl xl:rounded-[3.125rem] overflow-hidden z-10">
              <Image
                src={images[currentImageIndex]}
                alt={`${serviceName} - Image ${currentImageIndex + 1}`}
                fill
                className="object-cover"
              />
              {images.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black/70 rounded-full text-white hover:bg-black/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black/70 rounded-full text-white hover:bg-black/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>

            <div className="flex justify-center items-center gap-2 mt-4 sm:mt-6 z-10 relative xl:absolute xl:bottom-[-45] xl:left-1/2 xl:transform xl:-translate-x-1/2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`hover:cursor-pointer rounded-full transition-all duration-300 ${
                    index === currentImageIndex
                      ? "bg-(--primary-background) w-2 h-2"
                      : "bg-[#D9D9D9] w-2 h-2"
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="w-full space-y-4 sm:space-y-6">
            {h2Title && (
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-(--text-primary) leading-snug sm:max-w-2xl mx-auto">
                {h2Title}
              </h2>
            )}
            <div className="space-y-3 sm:space-y-4">
              {textDescription && textDescription.length > 0 ? (
                textDescription.map((desc, index) => (
                  <p
                    key={index}
                    className="text-sm text-justify sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed max-w-full sm:max-w-2xl mx-auto whitespace-pre-wrap mb-4 prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: desc }}
                  />
                ))
              ) : (
                <p
                  className="text-sm text-justify sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed max-w-full sm:max-w-2xl mx-auto whitespace-pre-wrap prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: description }}
                />
              )}
            </div>
            <div className="sm:max-w-2xl mx-auto flex flex-col items-start gap-3 mt-4 sm:mt-6">
              {btnTitle && (
                <p className="text-base sm:text-lg font-semibold font-opensans text-(--text-primary)">
                  {btnTitle}
                </p>
              )}
              <Link
                href={btnLink || "/contact-us"}
                className="group inline-flex items-center gap-2 px-6 py-3 bg-(--primary-background) text-white font-opensans font-semibold rounded-md hover:bg-(--text-brand) transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
              >
                {btn || "Get Free Project Consultation"}
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full border-t-[0.1px] border-(--border-secondary) mb-6 sm:mb-8 mt-12 sm:mt-16 xl:mt-19"></div>
      <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          <div className="w-full lg:w-2/3 space-y-8 sm:space-y-12">
            {content &&
              content.map((section, idx) => (
                <div key={idx} className="space-y-3 sm:space-y-4.5">
                  <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold text-(--text-primary)">
                    {section.title}
                  </h2>
                  <div className="space-y-4">
                    {(() => {
                      const blocks: {
                        type: "paragraph" | "bullets" | "workflow";
                        items: string[];
                      }[] = [];
                      section.description.forEach((item) => {
                        const isBullet = item.trim().startsWith("•");
                        const isWorkflow =
                          item.includes("→") && item.split("→").length >= 3;
                        const lastBlock = blocks[blocks.length - 1];

                        if (isWorkflow) {
                          blocks.push({ type: "workflow", items: [item] });
                        } else if (isBullet) {
                          if (lastBlock && lastBlock.type === "bullets") {
                            lastBlock.items.push(item);
                          } else {
                            blocks.push({ type: "bullets", items: [item] });
                          }
                        } else {
                          if (lastBlock && lastBlock.type === "paragraph") {
                            lastBlock.items.push(item);
                          } else {
                            blocks.push({ type: "paragraph", items: [item] });
                          }
                        }
                      });

                      return blocks.map((block, bIdx) => {
                        if (block.type === "workflow") {
                          return block.items.map((workflowText, wIdx) => {
                            const steps = workflowText
                              .split("→")
                              .map((s) => s.trim())
                              .filter(Boolean);

                            return (
                              <div
                                key={wIdx}
                                className="my-6 p-4 sm:p-6 bg-linear-to-br from-gray-50/90 via-white to-red-50/20 border border-gray-200/90 rounded-2xl shadow-xs"
                              >
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-7 gap-3 xl:gap-5">
                                  {steps.map((step, sIdx) => {
                                    const StepIcon = getWorkflowStepIcon(
                                      step,
                                      sIdx,
                                    );
                                    const isLast = sIdx === steps.length - 1;

                                    return (
                                      <div
                                        key={sIdx}
                                        className="relative flex flex-col items-center justify-between p-3 sm:p-3.5 min-h-[170px] bg-white rounded-xl border border-gray-200 hover:border-(--button-bg-primary) shadow-2xs hover:shadow-md transition-all duration-300 group hover:-translate-y-1 text-center"
                                      >
                                        {/* Step Number Badge */}
                                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-(--button-bg-primary) text-white font-bold text-xs sm:text-sm flex items-center justify-center font-play shadow-xs mb-2 group-hover:scale-110 transition-transform shrink-0">
                                          {sIdx + 1}
                                        </div>

                                        {/* Step Icon */}
                                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-red-50 text-(--button-bg-primary) flex items-center justify-center mb-2 group-hover:bg-(--button-bg-primary) group-hover:text-white transition-colors duration-300 shrink-0">
                                          <StepIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                                        </div>

                                        {/* Step Title */}
                                        <span className="text-xs sm:text-[13px] font-semibold text-(--text-primary) font-opensans leading-tight">
                                          {step}
                                        </span>

                                        {/* Centered Drawn Line Arrow in the Gap on XL screens */}
                                        {!isLast && (
                                          <div className="hidden xl:flex items-center justify-center absolute -right-5 top-1/2 -translate-y-1/2 w-5 z-20 pointer-events-none">
                                            <div className="flex items-center text-(--button-bg-primary)">
                                              <span className="w-2.5 h-[2px] bg-red-200 group-hover:bg-(--button-bg-primary) transition-colors" />
                                              <ChevronRight className="w-4 h-4 -ml-1.5 text-(--button-bg-primary) stroke-[2.5]" />
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          });
                        }

                        if (block.type === "bullets") {
                          return (
                            <div
                              key={bIdx}
                              className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 my-4 max-w-full lg:max-w-5xl"
                            >
                              {block.items.map((bulletItem, itemIdx) => {
                                const cleanText = bulletItem.replace(
                                  /^[•\s]+/,
                                  "",
                                );
                                return (
                                  <div
                                    key={itemIdx}
                                    className="flex items-start gap-2.5 group/bullet transition-all duration-300 hover:translate-x-1"
                                  >
                                    <span className="text-black font-bold text-xl leading-none mt-0.5 shrink-0 select-none">
                                      •
                                    </span>
                                    <span
                                      className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed prose max-w-none"
                                      dangerouslySetInnerHTML={{
                                        __html: cleanText,
                                      }}
                                    />
                                  </div>
                                );
                              })}
                            </div>
                          );
                        }

                        return block.items.map((para, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-sm text-justify sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed max-w-full lg:max-w-5xl prose max-w-none"
                            dangerouslySetInnerHTML={{ __html: para }}
                          />
                        ));
                      });
                    })()}
                    {section.btn && (
                      <div className="pt-2 flex flex-col items-start gap-3">
                        {section.btnTitle && (
                          <p className="text-base sm:text-lg font-semibold font-opensans text-(--text-primary)">
                            {section.btnTitle}
                          </p>
                        )}
                        <Link
                          href={section.btnLink || btnLink || "/contact-us"}
                          suppressHydrationWarning
                          className="group inline-flex items-center gap-2 px-6 py-3 bg-(--primary-background) text-white font-opensans font-semibold rounded-md hover:bg-(--text-brand) transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
                        >
                          {section.btn}
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
          <div className="w-full lg:w-1/3 lg:sticky lg:top-39 max-h-[calc(100vh-8rem)] overflow-y-auto no-scrollbar">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
              <h2 className="text-(--text-secondary) font-play text-center text-2xl font-bold mb-4">
                TELL US ABOUT YOUR PROJECT
              </h2>
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
                noValidate
              >
                <div>
                  <InputField
                    ref={nameInputRef}
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Name"
                    className="w-full p-3 border border-(--border-gray) rounded font-opensans text-(--text-secondary) transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                    onInput={(e: React.FormEvent<HTMLInputElement>) => {
                      const target = e.currentTarget;
                      target.value = target.value.replace(/[^a-zA-Z\s]/g, "");
                    }}
                  />
                  {errors.fullName && (
                    <p className="text-left text-red-500 text-sm mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>
                <div>
                  <InputField
                    type="tel"
                    name="phoneNumber"
                    maxLength={15}
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    onWheel={(e) => (e.target as HTMLInputElement).blur()}
                    placeholder="Mobile / WhatsApp No."
                    className="w-full p-3 border border-(--border-gray) rounded font-opensans text-(--text-secondary) transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                    onInput={(e: React.FormEvent<HTMLInputElement>) => {
                      const target = e.currentTarget;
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
                    <p className="text-left text-red-500 text-sm mt-1">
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
                    placeholder="Email"
                    className="w-full p-3 border border-(--border-gray) rounded font-opensans text-(--text-secondary) transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                  />
                  {errors.email && (
                    <p className="text-left text-red-500 text-sm mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <textarea
                    name="projectDetails"
                    value={formData.projectDetails}
                    onChange={handleChange}
                    placeholder={`Project Requirement\n(Factory / Warehouse / Shed / PEB / Area)`}
                    className="w-full p-3 border border-(--border-gray) rounded font-opensans text-(--text-secondary) transition-colors focus:outline-none focus:border-(--button-bg-primary) resize-y"
                    rows={3}
                  ></textarea>
                  {errors.projectDetails && (
                    <p className="text-left text-red-500 text-sm mt-1">
                      {errors.projectDetails}
                    </p>
                  )}
                </div>

                {/* <div>
                                    <div className="transform origin-top-left scale-[0.77] sm:scale-100">
                                        <ReCAPTCHA
                                            ref={recaptchaRef}
                                            sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
                                            onChange={handleRecaptchaChange}
                                        />
                                        {errors.captcha && <p className="text-left text-red-500 text-sm mt-1">{errors.captcha}</p>}
                                    </div>
                                </div> */}

                <button
                  type="submit"
                  disabled={loading}
                  className={`group inline-flex justify-center items-center gap-2 px-6 py-3 bg-(--primary-background) text-white font-opensans font-semibold rounded-md hover:bg-(--text-brand) transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
                >
                  {loading ? "Sending..." : "Get Detailed Estimate"}
                </button>
                {status.message && (
                  <div
                    className={`mt-4 text-center text-sm ${status.type === "success" ? "text-green-600" : "text-red-600"}`}
                  >
                    {status.message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetailContentSection;
