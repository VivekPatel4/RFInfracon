'use client'

import ImageBanner from '@/components/ui/ImageBanner'
import { useRef, useEffect, useState } from 'react'
import { Phone, Mail, MapPin, Headset, CheckCircle, X, Loader2 } from 'lucide-react'
import InputField from '@/components/ui/InputField'
import SelectField from '@/components/ui/SelectField'
import TextArea from '@/components/ui/TextArea'
import Button from '@/components/ui/Button'
import Image from 'next/image'
import Link from 'next/link'
import { CreateContact } from '@/axios/AxiosConfig'
import { useAppSelector } from '@/store/hooks'
import { MdLocationOn, MdPhoneInTalk } from "react-icons/md";
import CallToActionSection from '@/components/Layout/CallToActionSection'
import ReCAPTCHA from "react-google-recaptcha";
import { serviceData } from '@/Constant/Data'
import { formatPhoneNumber } from '@/utils/utils'

interface ActionState {
    success: boolean;
    error: string | null;
}

const initialState: ActionState = {
    success: false,
    error: null
};

const getMapEmbedUrl = (url: string | undefined) => {
    if (!url) return "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.5300250785976!2d72.7791275!3d23.004303500000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6791a3f822bde7e9%3A0x962ef8183fdf49cf!2sRidhish%20Factory%20Infracon%20–%20PEB%20Manufacturer%2C%20Steel%20Structures%20%26%20Industrial%20Sheds%20Ahmedabad!5e0!3m2!1sen!2sin!4v1769692203512!5m2!1sen!2sin";

    if (url.includes("google.com/maps/embed")) {
        return url;
    }

    try {
        if (url.includes("/maps/place/")) {
            const parts = url.split("/maps/place/");
            if (parts.length > 1) {
                const queryPart = parts[1].split("/")[0];
                return `https://maps.google.com/maps?q=${queryPart}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
            }
        }
    } catch (e) {
        console.error("Error parsing map URL", e);
    }

    return url;
};

const SuccessModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative animate-in fade-in zoom-in duration-300">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X size={24} />
                </button>
                <div className="flex flex-col items-center text-center space-y-4 pt-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">Thank You!</h3>
                    <p className="text-gray-600">
                        Your message has been sent successfully. We will get back to you soon with a detailed proposal.
                    </p>
                    <button
                        onClick={onClose}
                        className="w-full bg-(--primary-background) text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 shadow-md hover:shadow-lg mt-2"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

const Page = () => {
    const [state, setState] = useState<ActionState>(initialState);
    const [isPending, setIsPending] = useState(false);
    const [formDataToSubmit, setFormDataToSubmit] = useState<FormData | null>(null);
    const [captchaToken, setCaptchaToken] = useState<string | null>(null);

    useEffect(() => {
        const submitForm = async () => {
            if (formDataToSubmit) {
                setIsPending(true);
                try {
                    const data = {
                        fullName: formDataToSubmit.get('fullName') as string,
                        phoneNumber: formDataToSubmit.get('phoneNumber') as string,
                        email: formDataToSubmit.get('email') as string,
                        serviceRequired: formDataToSubmit.get('serviceRequired') as string,
                        projectDetails: formDataToSubmit.get('projectDetails') as string,
                        source: 'Contact Us'
                    };
                    const response = await CreateContact(data);
                    if (response.status === 201) {
                        setState({ success: true, error: null });
                    } else {
                        setState({ success: false, error: 'Something went wrong. Please try again.' });
                    }
                } catch (err: any) {
                    setState({
                        success: false,
                        error: err.response?.data?.message || 'Something went wrong. Please try again.'
                    });
                } finally {
                    setIsPending(false);
                    setFormDataToSubmit(null);
                }
            }
        };
        submitForm();
    }, [formDataToSubmit]);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);
    const recaptchaRef = useRef<any>(null); // Ref for ReCAPTCHA
    const { contactInfo, loading } = useAppSelector((state) => state.contactInfo);

    useEffect(() => {
        if (state.success) {
            setIsDialogOpen(true);
            if (formRef.current) {
                formRef.current.reset();
                setIsServiceSelected(false);
            }
            // Reset Captcha on Success
            if (recaptchaRef.current) {
                recaptchaRef.current.reset();
            }
            setCaptchaToken(null);
        }
    }, [state.success]);

    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [isServiceSelected, setIsServiceSelected] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newErrors: { [key: string]: string } = {};

        const fullName = formData.get('fullName') as string;
        if (!fullName || fullName.trim() === '') {
            newErrors.fullName = 'Please enter Full Name';
        }

        const phoneNumber = formData.get('phoneNumber') as string;
        if (!phoneNumber || phoneNumber.trim() === '') {
            newErrors.phoneNumber = 'Please enter Phone Number';
        } else if (!/^\d{10}$/.test(phoneNumber.trim())) {
            newErrors.phoneNumber = 'Number is not valid';
        }

        const email = formData.get('email') as string;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            newErrors.email = 'Please enter a valid Email Address';
        }

        const serviceRequired = formData.get('serviceRequired') as string;
        if (!serviceRequired || serviceRequired.trim() === '') {
            newErrors.serviceRequired = 'Please select a Service';
        }

        const projectDetails = formData.get('projectDetails') as string;
        if (!projectDetails || projectDetails.trim() === '') {
            newErrors.projectDetails = 'Please enter Project Details';
        }

        if (!captchaToken) {
            newErrors.captcha = "Please complete the reCAPTCHA";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            // Reset captcha if there are errors (user request to refresh/reset on click)
            if (recaptchaRef.current) {
                recaptchaRef.current.reset();
            }
            setCaptchaToken(null);
            return;
        }

        setErrors({});
        setFormDataToSubmit(formData);
    };

    const handleInputChange = (field: string) => {
        if (errors[field]) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    const handleRecaptchaChange = (token: string | null) => {
        setCaptchaToken(token);
        console.log(token);
        if (token) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors['captcha'];
                return newErrors;
            });
        }
    };

    const formContainerRef = useRef<HTMLDivElement>(null);

    const scrollToForm = () => {
        formContainerRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

    return (
        <>
            <ImageBanner
                backgroundImage="/ContactUs/banner.png"
                breadcrumbText="GET IN TOUCH"
                children={<h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
                    <div className="text-(--text-white)">Let’s Build Your Factory <span className="text-(--text-brand)">Right</span></div>
                </h1>}
                description="Share your project details and get expert guidance from our team.
 We deliver reliable, execution-ready industrial solutions across Gujarat."
            />

            <div className="px-6 py-10 lg:px-12 lg:py-12 xl:px-24 xl:py-16 container mx-auto">
                {/* Header Section */}
                <div className="flex flex-col justify-between mb-8 gap-8">
                    <h2 className="text-4xl font-bold uppercase text-(--text-secondary)">Contact Us</h2>
                    <p className="md:w-1/2 font-opensans text-(--text-muted) text-sm md:text-lg">
                        <span className='font-semibold'>Planning a factory, warehouse, or PEB structure?</span><br />
                        Share your project details and get expert guidance from our team. <br />
                        We deliver reliable, execution-ready industrial solutions across Gujarat.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Left Column: Get in Touch Form */}
                    <div ref={formContainerRef} className="lg:col-span-2 bg-(--bg-tertiary) p-4 md:p-8 rounded-2xl">
                        <h3 className="text-xl font-bold uppercase text-(--text-secondary) mb-4">Get In Touch</h3>
                        <div className="h-px bg-gray-300 w-full mb-6"></div>
                        <p className="text-(--text-muted) font-opensans mb-8">
                            Fill the form and let’s get started.
                        </p>

                        {state.error && (
                            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                                {state.error}
                            </div>
                        )}

                        <form className="space-y-6" onSubmit={handleSubmit} ref={formRef} noValidate>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <InputField
                                        label="Full Name*"
                                        name="fullName"
                                        type='text'
                                        placeholder="your name"
                                        onChange={() => handleInputChange('fullName')}
                                        onInput={(e: any) => {
                                            e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                                        }}
                                    />
                                    {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                                </div>
                                <div>
                                    <InputField
                                        label="Phone Number*"
                                        type="tel"
                                        name="phoneNumber"
                                        placeholder="+91 88662 01010"
                                        maxLength={15}
                                        minLength={10}
                                        onChange={() => handleInputChange('phoneNumber')}
                                        onInput={(e: any) => {
                                            const target = e.target as HTMLInputElement;
                                            target.value = target.value.replace(/[^0-9+]/g, '');
                                            if ((target.value.match(/\+/g) || []).length > 1) {
                                                target.value = target.value.replace(/\+/g, (match, offset) => offset === target.value.indexOf('+') ? '+' : '');
                                            }
                                        }}
                                    />
                                    {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
                                </div>
                            </div>

                            <div>
                                <InputField
                                    label="Email Address*"
                                    name="email"
                                    type="email"
                                    placeholder="ridhishfactory@gmail.com"
                                    onChange={() => handleInputChange('email')}
                                />
                                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                            </div>

                            <div>
                                <SelectField
                                    label="Select Services Required*"
                                    name="serviceRequired"
                                    placeholder="Select Services Required"
                                    options={serviceData.map((service: any) => service.title)}
                                    className={isServiceSelected ? "" : "text-gray-400"}
                                    onChange={(e) => {
                                        setIsServiceSelected(!!e.target.value);
                                        handleInputChange('serviceRequired');
                                    }}
                                />
                                {errors.serviceRequired && <p className="text-red-500 text-sm mt-1">{errors.serviceRequired}</p>}
                            </div>

                            <div>
                                <TextArea
                                    label="Project Details*"
                                    name="projectDetails"
                                    placeholder="Project Details..."
                                    rows={4}
                                    onChange={() => handleInputChange('projectDetails')}
                                />
                                {errors.projectDetails && <p className="text-red-500 text-sm mt-1">{errors.projectDetails}</p>}
                            </div>

                            <div>
                                <div className="transform origin-top-left scale-[0.77] sm:scale-100">
                                    <ReCAPTCHA
                                        ref={recaptchaRef}
                                        sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
                                        onChange={handleRecaptchaChange}
                                    />
                                    {errors.captcha && <p className="text-red-500 text-sm mt-1">{errors.captcha}</p>}
                                </div>
                            </div>
                            <Button variant={"primary"} type="submit" disabled={isPending}>
                                {isPending ? (
                                    <div className="flex items-center gap-2">
                                        <Loader2 className="animate-spin" size={20} />
                                        <span>Sending...</span>
                                    </div>
                                ) : 'Send Message'}
                            </Button>
                        </form>
                    </div>

                    <div className="space-y-8">
                        <div className="bg-(--bg-tertiary) p-8 rounded-lg">
                            <h3 className="text-xl font-bold uppercase text-(--text-secondary) mb-4">Contact Information</h3>
                            <div className="h-px bg-gray-300 w-full mb-6"></div>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div>
                                        <MdPhoneInTalk className="w-6 h-6 mt-1 text-(--text-primary)" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-(--text-secondary)">Call Us</p>
                                        <Link
                                            suppressHydrationWarning
                                            href={`tel:${info?.phoneNumber || "+91 88662 01010"}`}
                                            className="text-(--text-muted) font-opensans hover:text-(--text-brand) duration-300"
                                        >
                                            {formatPhoneNumber(info?.phoneNumber || "+91 8866 201 010")}
                                        </Link>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div>
                                        <Mail className="w-6 h-6 mt-1 text-(--text-primary)" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-(--text-secondary)">Email</p>
                                        <Link
                                            suppressHydrationWarning
                                            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${info?.email || "ridhishfactory@gmail.com"}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-(--text-muted) font-opensans hover:text-(--text-brand) duration-300 transition-colors"
                                        >
                                            {info?.email || "ridhishfactory@gmail.com"}
                                        </Link>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div>
                                        <MdLocationOn className="w-6 h-6 mt-1 text-(--text-primary)" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-(--text-secondary)">Address</p>
                                        <Link
                                            suppressHydrationWarning
                                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                                info?.address ||
                                                "A-28-29, Swastik Ind Park, Kuha Daskroi Ahmedabad, Gujarat - 382433"
                                            )}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`text-(--text-muted) text-sm hover:text-(--text-brand) duration-300 font-opensans transition-colors`}
                                        >
                                            {info?.address || "A-28-29, Swastik Ind Park, Kuha Daskroi Ahmedabad, Gujarat - 382433"}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Contact Card */}
                        <div className="bg-(--primary-background) text-(--text-white) p-8 rounded-lg flex items-center gap-6">
                            <Image src="/ContactUs/Vector_2.svg" alt="" width={48} height={48} className="object-contain" />
                            <div>
                                <h3 className="text-xl font-bold uppercase">Quick Contact</h3>
                                <Link
                                    suppressHydrationWarning
                                    href={`tel:${info?.phoneNumber || "+91 88662 01010"}`}
                                    className="text-lg"
                                >
                                    {formatPhoneNumber(info?.phoneNumber || "+91 8866 201 010")}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div >

            <div className="container mx-auto px-6 lg:px-12 pb-12 lg:pb-16">
                {loading ? (
                    <div className="h-80 w-full rounded-2xl bg-gray-200 animate-pulse" />
                ) : (
                    <iframe
                        src={getMapEmbedUrl(info?.mapLink)}
                        width="100%"
                        className="h-80 border-0 w-full rounded-2xl"
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                )}
            </div>
            <CallToActionSection onQuoteClick={scrollToForm} />
            <SuccessModal isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)} />
        </>
    );
}

export default Page