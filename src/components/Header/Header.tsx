
'use client';

import React, { useState } from 'react';
import { Phone, Mail, Facebook, Youtube, Linkedin, Instagram, Menu, X, MailCheck, MailIcon } from 'lucide-react';
import Image from 'next/image';

import { faFacebookF, faYoutube, faLinkedinIn, faInstagram, faFacebook, faSquareLinkedin } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAppSelector } from '@/store/hooks';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    const { contactInfo } = useAppSelector((state) => state.contactInfo);

    const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

    const isActive = (path: string) => pathname === path || pathname?.startsWith(`${path}/`);

    // Navigation Links
    const navLinks = [
        { name: 'Home', href: '/', active: pathname === '/' },
        { name: 'About Us', href: '/about-us', active: isActive('/about-us') },
        { name: 'Projects', href: '/projects', active: isActive('/projects') },
        { name: 'Services', href: '/services', active: isActive('/services') },
        { name: 'Products', href: '/products', active: isActive('/products') },
        { name: 'Industries Served', href: '/industrial-served', active: isActive('/industrial-served') },
        { name: 'Capabilities', href: '/capabilities', active: isActive('/capabilities') },
        { name: 'Service Location', href: '/service-location', active: isActive('/service-location') },
        { name: 'Blog', href: '/blog', active: isActive('/blog') },
        { name: 'Contact Us', href: '/contactUs', active: isActive('/contactUs') },
    ];

    return (
        <>
            <header className="w-full bg-[#FBFBFB]/80 backdrop-blur-md">
                {/* Top Bar */}
                <div className="w-full bg-(--secondary-background) text-(--text-white) h-12 flex items-center">
                    <div className="container mx-auto px-4 md:px-10 flex justify-between items-center h-full">
                        {/* Left Text */}
                        <div className="text-sm truncate hidden sm:block">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        </div>

                        {/* Social Icons */}
                        <div className="flex items-center gap-3">
                            {[
                                { icon: faFacebook, label: 'Facebook' },
                                { icon: faYoutube, label: 'Youtube' },
                                { icon: faSquareLinkedin, label: 'Linkedin' },
                                { icon: faInstagram, label: 'Instagram' }
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="w-8 h-8 bg-(--primary-foreground) rounded-full flex items-center justify-center shadow-[0px_13px_18px_0px_#11132314] cursor-pointer hover:bg-gray-200 transition-colors"
                                >
                                    <FontAwesomeIcon icon={item.icon} className="w-5 h-5 text-(--text-secondary)" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Header Area */}
                <div className="w-full bg-transparent border-b border-(--border-primary)">
                    <div className="px-4 md:px-8 py-4 flex flex-row justify-between items-center gap-2 md:gap-6">
                        <div className="relative shrink-0">
                            <div className="md:p-2 flex items-center justify-start">
                                <Image
                                    src="/logo.png"
                                    alt="RF Infracon"
                                    width={200}
                                    height={200}
                                    className="object-contain w-44 md:w-48 3xl:w-96 h-auto"
                                    priority
                                />
                            </div>
                        </div>
                        <div className="flex flex-row items-center gap-2 xl:gap-8 w-full xl:w-auto justify-end">
                            {/* Contact Info */}
                            <div className="flex sm:flex-col lg:flex-row items-center gap-3 lg:gap-8">
                                {/* Phone */}
                                <Link
                                    suppressHydrationWarning
                                    href={`tel:${info?.phoneNumber || "+91 88662 01010"}`}
                                    className="text-(--text-light) hover:text-(--text-brand) duration-300 text-md leading-relaxed "
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-5 h-5 rounded-full bg-(--secondary-background) flex items-center justify-center">
                                            <Phone className="w-3 h-3 text-(--text-white) fill-white" />
                                        </div>
                                        <span className="text-(--text-secondary) text-sm md:text-base hidden md:block">{info?.phoneNumber || "+91 88662 01010"}</span>
                                    </div>
                                </Link>
                                {/* Mail */}
                                <Link
                                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${info?.email || "ridhishfactory@gmail.com"}`}
                                    target="_blank"
                                    suppressHydrationWarning
                                    rel="noopener noreferrer"
                                    className="text-(--text-light) hover:text-(--text-brand) duration-300 text-md leading-relaxed "
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-5 h-5 rounded-full bg-(--secondary-background) flex items-center justify-center">
                                            <Image src="/mail.svg" alt="Mail" width={12} height={10} className="w-3 h-3" />
                                        </div>
                                        <span className="text-(--text-secondary) text-sm md:text-base hidden md:block">{info?.email || "ridhishfactory@gmail.com"}</span>
                                    </div>
                                </Link>
                            </div>
                            {/* Button */}
                            <div>
                                <Link href="/contactUs" suppressHydrationWarning>
                                    <button
                                        className="w-20 h-9 md:w-44 md:h-11 rounded-full bg-(--primary-background) text-(--text-white) font-bold text-xs md:text-lg border border-(--border-light) shadow-md hover:bg-[#a02227] transition-all duration-300 hover:scale-105 cursor-pointer flex items-center justify-center gap-2.5"
                                    >
                                        Get Quote
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation Bar */}
            </header >
            <div className="w-full bg-(--primary-foreground) border-b border-gray-200 shadow-sm sticky top-0 z-50">
                <div>
                    <div className="flex justify-between items-start md:items-center py-2 px-4 md:px-10">
                        {/* Desktop Menu */}
                        <nav className="hidden xl:flex w-full justify-between items-center">
                            {navLinks.map((link, idx) => (
                                <Link
                                    key={idx}
                                    href={link.href}
                                    suppressHydrationWarning
                                    className={`text-sm 3xl:text-xl transition-colors hover:text-(--primary-background) whitespace-nowrap flex items-center gap-1 p-1 3xl:p-3 xl: ${link.active ? 'text-(--primary-background) font-bold border-b-2 border-(--primary-background)' : 'text-(--text-secondary)'
                                        }`}>
                                    {link.active && <span className="text-lg leading-none">•</span>}
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        {/* Mobile Menu Button */}
                        <div className="xl:hidden w-full flex justify-end">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 cursor-pointer text-(--text-secondary)">
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Dropdown */}
                    {isMenuOpen && (
                        <div className="xl:hidden flex flex-col gap-2 pb-4">
                            {navLinks.map((link, idx) => (
                                <Link
                                    key={idx}
                                    href={link.href}
                                    suppressHydrationWarning
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`text-lg font-medium py-2 px-6 rounded hover:bg-gray-50 text-(--text-secondary) ${link.active ? 'text-(--primary-background)' : ''
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Header;
