'use client'

import ImageBanner from '@/components/ui/ImageBanner'
import { useActionState, useRef, useEffect } from 'react'
import { Phone, Mail, MapPin, Headset } from 'lucide-react'
import InputField from '@/components/ui/InputField'
import SelectField from '@/components/ui/SelectField'
import TextArea from '@/components/ui/TextArea'
import Button from '@/components/ui/Button'
import Image from 'next/image'
import Link from 'next/link'
import { CreateContact } from '@/axios/AxiosConfig'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { MdLocationOn, MdPhoneInTalk } from "react-icons/md";

interface ActionState {
    success: boolean;
    error: string | null;
}

const initialState: ActionState = {
    success: false,
    error: null
};

const submitContactForm = async (prevState: ActionState, formData: FormData): Promise<ActionState> => {
    try {
        const data = {
            fullName: formData.get('fullName') as string,
            phoneNumber: formData.get('phoneNumber') as string,
            email: formData.get('email') as string,
            serviceRequired: formData.get('serviceRequired') as string,
            projectDetails: formData.get('projectDetails') as string
        };

        const response = await CreateContact(data);
        if (response.status === 201) {
            return { success: true, error: null };
        }
        return { success: false, error: 'Something went wrong. Please try again.' };
    } catch (err: any) {
        return {
            success: false,
            error: err.response?.data?.message || 'Something went wrong. Please try again.'
        };
    }
};

const getMapEmbedUrl = (url: string | undefined) => {
    if (!url) return "https://www.google.com/maps/place/Swagat+Industrial+Park+3/@23.0001738,72.78039,15.38z/data=!4m6!3m5!1s0x395e7cb620a60cd5:0xc2366942630bb4d5!8m2!3d23.0013419!4d72.780595!16s%2Fg%2F11by_h434v?authuser=0&hl=en&entry=ttu&g_ep=EgoyMDI2MDExMy4wIKXMDSoASAFQAw%3D%3D";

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

const Page = () => {
    const [state, formAction, isPending] = useActionState(submitContactForm, initialState);
    const formRef = useRef<HTMLFormElement>(null);
    const { contactInfo, loading } = useAppSelector((state) => state.contactInfo);

    if (state.success && formRef.current) {
        formRef.current.reset();
    }

    const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

    return (
        <>
            <ImageBanner
                backgroundImage="/ContactUs/banner.png"
                breadcrumbText="GET IN TOUCH"
                children={<h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
                    <div className="text-(--text-white)">Something <span className="text-(--text-brand)">Great</span></div>
                </h1>}
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium."
            />

            <div className="px-6 py-10 lg:px-12 lg:py-12 xl:px-24 xl:py-16">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-8">
                    <h2 className="text-4xl font-bold uppercase text-(--text-secondary)">Contact Us</h2>
                    <p className="md:w-1/2 font-opensans text-(--text-muted) text-sm md:text-lg">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Left Column: Get in Touch Form */}
                    <div className="lg:col-span-2 bg-(--bg-tertiary) p-8 rounded-2xl">
                        <h3 className="text-xl font-bold uppercase text-(--text-secondary) mb-4">Get In Touch</h3>
                        <div className="h-px bg-gray-300 w-full mb-6"></div>
                        <p className="text-(--text-muted) font-opensans mb-8">
                            Fill out the form below and our team will get back to you within 24 hours with a detailed proposal.
                        </p>

                        {state.success && (
                            <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                                Thank you! Your message has been sent successfully. We will get back to you soon.
                            </div>
                        )}

                        {state.error && (
                            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                                {state.error}
                            </div>
                        )}

                        <form className="space-y-6" action={formAction} ref={formRef}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <InputField
                                    label="Full Name"
                                    name="fullName"
                                    placeholder="your name"
                                    required
                                />
                                <InputField
                                    label="Phone Number"
                                    name="phoneNumber"
                                    placeholder="+91 88662 01010"
                                    required
                                />
                            </div>

                            <InputField
                                label="Email Address"
                                name="email"
                                type="email"
                                placeholder="ridhishfactory@gmail.com"
                                required
                            />

                            <SelectField
                                label="Select Services Required"
                                name="serviceRequired"
                                placeholder="Select Services Required"
                                options={['Service 1', 'Service 2']}
                                required
                                className="text-gray-500"
                            />

                            <TextArea
                                label="Project Details"
                                name="projectDetails"
                                placeholder="Project Details..."
                                required
                                rows={4}
                            />
                            <Button variant={"primary"} type="submit" disabled={isPending}>
                                {isPending ? 'Sending...' : 'Send Message'}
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
                                            {info?.phoneNumber || "+91 88662 01010"}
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
                                            href={info?.mapLink || "#"}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`text-(--text-muted) text-sm hover:text-(--text-brand) duration-300 font-opensans transition-colors`}
                                        >
                                            {info?.address || "A-28-29, Swastik Ind Park, Village: Kuha, Kuha Dascroi Ahmedabad, Gujarat - 382433"}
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
                                    {info?.phoneNumber || "+91 88662 01010"}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-6 lg:px-12 xl:px-24 pb-12 lg:pb-16">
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

            {/* <section className="w-full px-4 sm:px-6 lg:px-12 pt-10 lg:pt-16">
                <div className="w-full max-w-screen-2xl mx-auto relative">
                    <div className="relative bg-(--primary-background) rounded-[2.5rem] overflow-hidden">
                        <div className="absolute inset-0 flex">
                            <div className="relative w-1/2 h-full">
                                <Image
                                    src="/home/Ready-to-Start-bg.png"
                                    alt="Construction Background Left"
                                    fill
                                    className="w-full h-full object-cover opacity-[0.17]"
                                />
                            </div>
                            <div className="relative w-1/2 h-full">
                                <Image
                                    src="/home/Ready-to-Start-bg.png"
                                    alt="Construction Background Right"
                                    fill
                                    className="w-full h-full object-cover opacity-[0.17]"
                                />
                            </div>
                        </div>

                        <div className="relative z-10 px-4 sm:px-6 lg:px-14 py-12 lg:py-14">
                            <div className="text-center space-y-6 lg:space-y-6">
                                <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-(--text-white) font-play leading-tight">
                                    Ready to Start your Next Project?
                                </h2>

                                <p className="text-base sm:text-lg lg:text-2xl text-(--text-white) font-play font-normal leading-relaxed max-w-5xl mx-auto">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.
                                </p>

                                <div className="pt-4 flex justify-center">
                                    <Link href={"/contactUs"}>
                                        <Button
                                            text="Get a Free Quote →"
                                            text_font_size="text-lg lg:text-2xl"
                                            text_color="text-[var(--text-secondary)]"
                                            fill_background_color="bg-white"
                                            border_border_radius="rounded-md"
                                            border_border="none"
                                            className="px-6 py-3 lg:px-8 lg:py-3 bg-(--primary-foreground)"
                                        // onClick={handleGetQuote}
                                        />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section> */}
        </>
    )
}

export default Page