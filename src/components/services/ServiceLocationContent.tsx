"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import ReCAPTCHA from "react-google-recaptcha";
import InputField from "@/components/ui/InputField";
import { requestQuote } from "@/axios/AxiosConfig";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FAQSection from "../Layout/FAQSection";

interface SectionItem {
  title?: string;
  description?: string;
  question?: string;
  answer?: string;
}

export interface Section {
  type: string;
  title: string;
  description?: string;
  list?: string[];
  footer?: string;
  items?: SectionItem[];
  btn?: string;
  btnLink?: string;
  btnTitle?: string;
}

interface ServiceLocationContentProps {
  data: {
    hero: {
      image?: string;
      title: string;
      subtitle: string;
      description: string[];
      btn?: string;
      btnLink?: string;
      btnTitle?: string;
    };
    sections: Section[];
  };
}

const ServiceLocationContent: React.FC<ServiceLocationContentProps> = ({
  data,
}) => {
  const router = useRouter();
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

  const nameInputRef = useRef<HTMLInputElement>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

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

    // if (!captchaToken) {
    //     tempErrors.captcha = "Please complete the reCAPTCHA";
    //     isValid = false;
    // }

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
        source: `Service Location - ${data.hero.title}`,
      });

      if (response.status === 201) {
        setFormData({
          fullName: "",
          phoneNumber: "",
          email: "",
          projectDetails: "",
        });
        recaptchaRef.current?.reset();
        const query = new URLSearchParams({
          source: "service-location",
          location: data?.hero?.title || "",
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

  const faqs = (data.sections.find((s) => s.type === "faq")?.items ||
    []) as unknown as { question: string; answer: string }[];

  return (
    <section
      className="w-full bg-no-repeat py-8 sm:py-12 md:py-16 lg:py-17.5"
    //   style={{ backgroundImage: "url('/Service/Service-details-bg1.png')" }}
    >
      <div className="w-full max-w-screen-2xl mx-auto px-6 md:px-10">
        {/* Hero Content Area */}
        <div className="flex flex-col xl:flex-row gap-6 sm:gap-8 xl:gap-17.5 items-start mb-12 sm:mb-16">
          <div className="w-full xl:w-1/2 relative">
            <div className="hidden xl:block absolute right-[-8px] top-[-8px] w-158 h-128 border border-[#CFCFCF] rounded-[3.125rem] z-0"></div>
            <div className="relative w-full h-64 sm:h-80 md:h-100 lg:h-112 xl:w-154 xl:h-124 rounded-2xl sm:rounded-3xl xl:rounded-[3.125rem] overflow-hidden z-10">
              {data.hero.image ? (
                <Image
                  src={data.hero.image}
                  alt={data.hero.title}
                  fill
                  className="object-cover"
                />
              ) : (
                <Image
                  src="/Service/service-detail-hero-bg.png"
                  alt={data.hero.title}
                  fill
                  className="object-cover"
                />
              )}
            </div>
          </div>

          <div className="w-full space-y-4 sm:space-y-6">
            <div className="space-y-3 sm:space-y-4 text-justify">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-(--text-primary) mb-4">
                {data.hero.subtitle}
              </h2>
              {data.hero.description.map((desc: string, index: number) => (
                <p
                  key={index}
                  className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed mb-4 whitespace-pre-line prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: desc }}
                />
              ))}
            </div>
            <div className="flex flex-col items-start gap-3 mt-4 sm:mt-6">
              {data.hero.btnTitle && (
                <p className="text-base sm:text-lg font-semibold font-opensans text-(--text-primary)">
                  {data.hero.btnTitle}
                </p>
              )}
              <Link
                href={data.hero.btnLink || "/contact-us"}
                className="group inline-flex items-center gap-2 px-6 py-3 bg-(--primary-background) text-white font-opensans font-semibold rounded-md hover:bg-(--text-brand) transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
              >
                {data.hero.btn || "Contact Us"}
              </Link>
            </div>
          </div>
        </div>

        <div className="w-full border-t-[0.1px] border-(--border-secondary) mb-6 sm:mb-8 mt-12 sm:mt-16 xl:mt-19"></div>

        {/* Grid layout for sticky form */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          <div className="w-full lg:w-2/3 space-y-12">
            {data.sections
              .filter((s: any) => s.type !== "faq")
              .map((section: any, idx: number) => (
                <div key={idx} className="space-y-4.5 group">
                  <h3
                    className="text-xl sm:text-2xl font-bold text-(--text-primary) prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: section.title }}
                  />

                  {section.description && (
                    <p
                      className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed text-justify whitespace-pre-line prose max-w-none"
                      dangerouslySetInnerHTML={{ __html: section.description }}
                    />
                  )}

                  {section.list && (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                      {section.list.map((item: string, i: number) => (
                        <li
                          key={i}
                          className="flex items-baseline gap-2 text-sm sm:text-base text-(--text-secondary) font-opensans"
                        >
                          <span className="w-1.5 h-1.5 shrink-0 bg-(--primary-background) rounded-full transform translate-y-[-2px]"></span>
                          <span
                            className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed whitespace-pre-line prose max-w-none"
                            dangerouslySetInnerHTML={{ __html: item }}
                          />
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.type === "grid" && section.items && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                      {section.items.map((item: any, i: number) => (
                        <div
                          key={i}
                          className="bg-white p-6 rounded-lg border border-gray-100 shadow-[0_0_10px_#0000001e] hover:shadow-[0_0_10px_#00000046] transition-all duration-300"
                        >
                          <h4
                            className="text-xl sm:text-2xl font-bold text-(--text-primary) mb-2 prose max-w-none"
                            dangerouslySetInnerHTML={{ __html: item.title }}
                          />
                          <p
                            className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed whitespace-pre-line prose max-w-none"
                            dangerouslySetInnerHTML={{
                              __html: item.description,
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {section.btn && (
                    <div className="pt-2 flex flex-col items-start gap-3">
                      {section.btnTitle && (
                        <p className="text-base sm:text-lg font-semibold font-opensans text-(--text-primary)">
                          {section.btnTitle}
                        </p>
                      )}
                      <Link
                        href={
                          section.btnLink || data.hero.btnLink || "/contact-us"
                        }
                        className="group inline-flex items-center gap-2 px-6 py-3 bg-(--primary-background) text-white font-opensans font-semibold rounded-md hover:bg-(--text-brand) transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
                      >
                        {section.btn}
                      </Link>
                    </div>
                  )}

                  {section.footer && (
                    <p
                      className="text-sm sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed text-justify whitespace-pre-line prose max-w-none mt-2"
                      dangerouslySetInnerHTML={{ __html: section.footer }}
                    />
                  )}
                </div>
              ))}
          </div>

          {/* Sticky Sidebar Form */}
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

      {/* FAQ Section Integrated */}
      {faqs.length > 0 && (
        <div className="mt-16">
          <FAQSection faqs={faqs} />
        </div>
      )}
    </section>
  );
};

export default ServiceLocationContent;
