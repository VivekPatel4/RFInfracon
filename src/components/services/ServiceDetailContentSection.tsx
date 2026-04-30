"use client"
import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import InputField from "@/components/ui/InputField";
import { requestQuote } from "@/axios/AxiosConfig";
import Link from 'next/link';

interface ContentSection {
    title: string;
    description: string[];
    btn?: string;
}

interface ServiceDetailContentProps {
    serviceName: string;
    // subTitle?: string;
    description: string;
    textDescription?: string[];
    images: string[];
    content?: ContentSection[];
}

const ServiceDetailContentSection: React.FC<ServiceDetailContentProps> = ({
    serviceName,
    // subTitle,
    description,
    textDescription,
    images,
    content
}) => {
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
        projectDetails: ""
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error' | '', message: string }>({ type: '', message: '' });

    const [errors, setErrors] = useState<{ [key: string]: string }>({
        fullName: "",
        phoneNumber: "",
        email: "",
        projectDetails: "",
        captcha: ""
    });
    const [captchaToken, setCaptchaToken] = useState<string | null>(null);

    const nameInputRef = useRef<HTMLInputElement>(null);
    const recaptchaRef = useRef<ReCAPTCHA>(null);

    const handleRecaptchaChange = (token: string | null) => {
        setCaptchaToken(token);
        if (token) {
            setErrors(prev => ({ ...prev, captcha: "" }));
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: "" });
    };

    const validate = () => {
        let tempErrors = { fullName: "", phoneNumber: "", email: "", projectDetails: "", captcha: "" };
        let isValid = true;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.fullName.trim()) {
            tempErrors.fullName = "Name is required";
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
        setStatus({ type: '', message: '' });

        try {
            const response = await requestQuote({ ...formData, source: `Service - ${serviceName}` });

            if (response.status === 201) {
                setStatus({ type: 'success', message: 'Request sent successfully!' });
                setFormData({ fullName: "", phoneNumber: "", email: "", projectDetails: "" });
                setCaptchaToken(null);
                recaptchaRef.current?.reset();
            } else {
                setStatus({ type: 'error', message: response.data?.message || 'Something went wrong.' });
            }
        } catch (error: any) {
            console.error("Error submitting form:", error);
            const errorMessage = error?.response?.data?.message || 'Failed to send request. Please try again.';
            setStatus({ type: 'error', message: errorMessage });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="w-full bg-fill bg-center bg-no-repeat py-8 sm:py-12 md:py-16 lg:py-17.5" style={{ backgroundImage: "url('/Service/Service-details-bg1.png')" }}>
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
                                    <button onClick={handlePrev} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black/70 rounded-full text-white hover:bg-black/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                                        <ChevronLeft size={16} />
                                    </button>
                                    <button onClick={handleNext} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-black/70 rounded-full text-white hover:bg-black/80 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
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
                                    className={`hover:cursor-pointer rounded-full transition-all duration-300 ${index === currentImageIndex
                                        ? 'bg-(--primary-background) w-2 h-2'
                                        : 'bg-[#D9D9D9] w-2 h-2'
                                        }`}
                                    aria-label={`Go to image ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    <div className="w-full space-y-4 sm:space-y-6">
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
                        <div className="sm:max-w-2xl mx-auto flex items-center mt-4 sm:mt-6 ">
                            <Link
                                href="/contact-us"
                                className="group inline-flex items-center gap-2 px-6 py-3 bg-(--primary-background) text-white font-opensans font-semibold rounded-md hover:bg-(--text-brand) transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full border-t-[0.1px] border-(--border-secondary) mb-6 sm:mb-8 mt-12 sm:mt-16 xl:mt-19"></div>
            <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
                    <div className="w-full lg:w-2/3 space-y-8 sm:space-y-12">
                        {content && content.map((section, idx) => (
                            <div key={idx} className="space-y-3 sm:space-y-4.5">
                                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold text-(--text-primary)">
                                    {section.title}
                                </h2>
                                <div className="space-y-4">
                                    {section.description.map((para, pIdx) => (
                                        <p 
                                            key={pIdx} 
                                            className="text-sm text-justify sm:text-base lg:text-lg font-opensans text-(--text-secondary) leading-relaxed max-w-full lg:max-w-5xl prose max-w-none"
                                            dangerouslySetInnerHTML={{ __html: para }}
                                        />
                                    ))}
                                    {section.btn && (
                                        <div className="pt-2">
                                            <Link
                                                href="/contact-us"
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
                            <h2 className="text-(--text-secondary) font-play text-center text-2xl font-bold mb-4">Have A Service in Mind?</h2>
                            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                                <div>
                                    <InputField
                                        ref={nameInputRef}
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        placeholder="Name"
                                        className="w-full p-3 border border-(--border-gray) rounded font-opensans text-(--text-secondary) transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                                        onInput={(e: any) => {
                                            e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                                        }}
                                    />
                                    {errors.fullName && <p className="text-left text-red-500 text-sm mt-1">{errors.fullName}</p>}
                                </div>
                                <div>
                                    <InputField
                                        type="tel"
                                        name="phoneNumber"
                                        maxLength={15}
                                        value={formData.phoneNumber}
                                        onChange={handleChange}
                                        onWheel={(e) => (e.target as HTMLInputElement).blur()}
                                        placeholder="Phone No."
                                        className="w-full p-3 border border-(--border-gray) rounded font-opensans text-(--text-secondary) transition-colors focus:outline-none focus:border-(--button-bg-primary)"
                                        onInput={(e: any) => {
                                            const target = e.target as HTMLInputElement;
                                            target.value = target.value.replace(/[^0-9+]/g, '');
                                            if ((target.value.match(/\+/g) || []).length > 1) {
                                                target.value = target.value.replace(/\+/g, (match, offset) => offset === target.value.indexOf('+') ? '+' : '');
                                            }
                                        }}
                                    />
                                    {errors.phoneNumber && <p className="text-left text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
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
                                    {errors.email && <p className="text-left text-red-500 text-sm mt-1">{errors.email}</p>}
                                </div>
                                <div>
                                    <textarea
                                        name="projectDetails"
                                        value={formData.projectDetails}
                                        onChange={handleChange}
                                        placeholder="Your Requirement"
                                        className="w-full p-3 border border-(--border-gray) rounded font-opensans text-(--text-secondary) transition-colors focus:outline-none focus:border-(--button-bg-primary) resize-y"
                                        rows={3}
                                    ></textarea>
                                    {errors.projectDetails && <p className="text-left text-red-500 text-sm mt-1">{errors.projectDetails}</p>}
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
                                    className={`group inline-flex justify-center items-center gap-2 px-6 py-3 bg-(--primary-background) text-white font-opensans font-semibold rounded-md hover:bg-(--text-brand) transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {loading ? 'Sending...' : 'Get Detailed Estimate'}
                                </button>
                                {status.message && (
                                    <div className={`mt-4 text-center text-sm ${status.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                                        {status.message}
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
};

export default ServiceDetailContentSection;
