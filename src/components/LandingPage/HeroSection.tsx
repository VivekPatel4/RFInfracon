"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import ReCAPTCHA from "react-google-recaptcha";
import InputField from "@/components/ui/InputField";
import { requestQuote } from "@/axios/AxiosConfig";
import { useAppSelector } from "@/store/hooks";

const HeroSection = () => {
    const [formData, setFormData] = useState({
        fullName: "",
        phoneNumber: "",
        email: "",
        projectDetails: ""
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error' | '', message: string }>({ type: '', message: '' });

    const { contactInfo } = useAppSelector((state) => state.contactInfo);
    const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

    const [errors, setErrors] = useState<{ [key: string]: string }>({
        fullName: "",
        phoneNumber: "",
        email: "",
        projectDetails: "",
        captcha: ""
    });
    const [captchaToken, setCaptchaToken] = useState<string | null>(null);

    const formRef = useRef<HTMLDivElement>(null);
    const nameInputRef = useRef<HTMLInputElement>(null);
    const [isBouncing, setIsBouncing] = useState(false);

    const handleRecaptchaChange = (token: string | null) => {
        setCaptchaToken(token);
        if (token) {
            setErrors(prev => ({ ...prev, captcha: "" }));
        }
    };

    const handleGetFreeQuote = (e: React.MouseEvent) => {
        e.preventDefault();
        if (formRef.current) {
            formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setIsBouncing(false); // Reset first
            setTimeout(() => {
                setIsBouncing(true);
                setTimeout(() => setIsBouncing(false), 1000); // Duration matches animation
            }, 10);
        }

        if (nameInputRef.current) {
            nameInputRef.current.focus({ preventScroll: true });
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
            const response = await requestQuote({ ...formData, source: 'Landing Page' });

            if (response.status === 201) {
                setStatus({ type: 'success', message: 'Quote request sent successfully!' });
                setFormData({ fullName: "", phoneNumber: "", email: "", projectDetails: "" });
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
        <section className="relative w-full bg-[url('/landing-page/banner.jpg')] bg-cover bg-center flex flex-col justify-center p-6 md:p-12 text-(--text-white) overflow-hidden isolate">
            {/* Dark Gradient Overlay */}
            <div
                className="absolute inset-0 -z-10 opacity-90"
                style={{
                    background: 'linear-gradient(121.87deg, #000000 16.23%, #000000 44%, #492626 69.2%, #BA2028 94.72%)'
                }}
            ></div>
            <div
                className="absolute inset-0 -z-10 pointer-events-none bg-size-[50px_50px]"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
          `
                }}
            ></div>
            <div>
                <Link suppressHydrationWarning href="https://rfinfra.com/">
                    <Image
                        src="/landing-page/white-logo.png"
                        alt="RF Infracon Logo"
                        width={200}
                        height={50}
                        className="object-cover"
                        priority
                    />
                </Link>
            </div>
            <div className="flex justify-between items-center max-w-7xl w-full mx-auto gap-16 max-lg:flex-col max-lg:text-center max-lg:gap-12">
                <div className="flex-1 max-lg:flex-none">
                    <h1 className="font-play text-[3rem] leading-[1.1] font-bold uppercase my-6 max-lg:text-[2rem] max-sm:text-[2rem]">
                        <span className="text-(--text-white) block">PEB Structure Manufacturer &</span>
                        <span className="text-(--text-brand) block">Turnkey Industrial Construction Company</span>
                    </h1>
                    <p className="font-opensans text-(--text-light) text-lg leading-relaxed max-w-2xl mb-10 text-justify">
                        Ridhish Factory Infracon is a trusted PEB structure manufacturer in Ahmedabad, delivering PEB steel buildings, industrial sheds, warehouses, and turnkey industrial EPC projects across Gujarat. <br />
                        From design & engineering to fabrication, civil construction, and erection, we build industrial infrastructure that is fast to execute, structurally compliant, and future-ready.
                        Serving Ahmedabad, Changodar, Sanand, Vatva GIDC, Naroda GIDC, Bavla, Dahej SEZ, Vapi & Gujarat statewide.
                    </p>
                    <div className="flex gap-4 flex-col sm:flex-row max-lg:justify-center w-full">
                        <button
                            onClick={handleGetFreeQuote}
                            className="px-8 py-3 text-base font-opensans font-semibold rounded uppercase border-2 border-(--button-bg-primary) bg-(--button-bg-primary) text-(--button-text-primary) transition-all hover:bg-[#d32f2f] hover:border-[#d32f2f] cursor-pointer w-full sm:w-auto"
                        >
                            Get Free Quote
                        </button>
                        <Link
                            suppressHydrationWarning
                            href={`tel:${info?.phoneNumber || "+91 88662 01010"}`}
                            className="px-10 py-3 text-base font-opensans duration-500 font-semibold rounded uppercase border-2 border-white bg-transparent text-(--text-white) transition-all cursor-pointer w-full sm:w-auto text-center hover:bg-white hover:text-black"
                        >
                            Call Now
                        </Link>
                    </div>
                </div>

                {/* Right Content - Form */}
                <div className="flex-none w-full max-w-[450px] z-10 max-lg:max-w-[500px]">
                    <div
                        id="quote-form-section"
                        ref={formRef}
                        className={`bg-(--bg-primary) p-6 md:p-10 rounded-xl shadow-2xl max-sm:p-6 ${isBouncing ? 'animate-bounce-once' : ''}`}
                    >
                        <h2 className="text-(--text-secondary) font-play text-2xl font-bold mb-6">Request a Project Quote</h2>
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

                            <div>
                                <div className="transform origin-top-left scale-[0.77] sm:scale-100">
                                    <ReCAPTCHA
                                        sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
                                        onChange={handleRecaptchaChange}
                                    />
                                    {errors.captcha && <p className="text-left text-red-500 text-sm mt-1">{errors.captcha}</p>}
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full p-3.5 bg-(--button-bg-primary) text-(--button-text-primary) border-none rounded text-base font-bold uppercase cursor-pointer transition-colors hover:bg-[#d32f2f] mt-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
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
        </section>
    );
};

export default HeroSection;
