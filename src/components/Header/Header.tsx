
'use client';

import React, { useState } from 'react';
import { Phone, Mail, Facebook, Youtube, Linkedin, Instagram, Menu, X, MailCheck, MailIcon } from 'lucide-react';
import Image from 'next/image';

import { faFacebookF, faYoutube, faLinkedinIn, faInstagram, faFacebook, faSquareLinkedin } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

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
        { name: 'Service Location', href: '#', active: isActive('/service-location') },
        { name: 'Blog', href: '/blog', active: isActive('/blog') },
        { name: 'Contact Us', href: '/contactUs', active: isActive('/contactUs') },
    ];

    return (
        <>
            <header className="w-full font-sans  bg-[#FBFBFB]/80 backdrop-blur-md">
                {/* Top Bar */}
                <div className="w-full bg-(--secondary-background) text-(--text-white) h-12 flex items-center">
                    <div className="container mx-auto px-4 md:px-10 flex justify-between items-center h-full">
                        {/* Left Text */}
                        <div className="text-sm font-normal truncate hidden sm:block">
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
                                    className="w-9 h-9 bg-(--primary-foreground) rounded-full flex items-center justify-center shadow-[0px_13px_18px_0px_#11132314] cursor-pointer hover:bg-gray-200 transition-colors"
                                >
                                    <FontAwesomeIcon icon={item.icon} style={{ color: "#333333" }} className="w-5 h-5" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Header Area */}
                <div className="w-full bg-transparent border-b border-(--border-primary)">
                    <div className="container mx-auto px-4 md:px-10 py-4 flex flex-col xl:flex-row justify-between items-center gap-6">

                        {/* Logo Section */}
                        <div className="relative shrink-0">
                            <div className="p-2 flex items-center justify-start">
                                <Image
                                    src="/logo.png"
                                    alt="RF Infracon"
                                    width={320}
                                    height={320}
                                    className="object-contain object-left"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Info & Button Section */}
                        {/* User requested: Phone, Mail, Button in same position (row) */}
                        <div className="flex flex-col xl:flex-row items-center gap-6 xl:gap-8 w-full xl:w-auto">

                            {/* Contact Info */}
                            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                                {/* Phone */}
                                <div className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-full bg-(--secondary-background) flex items-center justify-center">
                                        <Phone className="w-3 h-3 text-(--text-white) fill-white" />
                                    </div>
                                    <span className="text-(--text-secondary) font-medium text-sm md:text-base">+91 88662 01010</span>
                                </div>
                                {/* Mail */}
                                <div className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-full bg-(--secondary-background) flex items-center justify-center">
                                        <Image src="/mail.svg" alt="Mail" width={12} height={10} className="w-3 h-3" />
                                    </div>
                                    <span className="text-(--text-secondary) font-medium text-sm md:text-base">ridhishfactory@gmail.com</span>
                                </div>
                            </div>

                            {/* Button */}
                            <div>
                                <button
                                    className="w-44 h-11 rounded-full bg-(--primary-background) text-(--text-white) font-bold text-lg border border-(--border-light) shadow-md hover:bg-[#a02227] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2.5"
                                >
                                    Get Quote
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation Bar */}
            </header >
            <div className="w-full bg-(--primary-foreground) border-b border-gray-200 shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 md:px-10">
                    <div className="flex justify-between items-start md:items-center py-4">
                        {/* Desktop Menu */}
                        <nav className="hidden xl:flex w-full justify-between items-center">
                            {navLinks.map((link, idx) => (
                                <Link
                                    key={idx}
                                    href={link.href}
                                    className={`text-sm font-medium transition-colors hover:text-(--primary-background) whitespace-nowrap px-1 flex items-center gap-1 pb-0.5 ${link.active ? 'text-(--primary-background) font-bold border-b-2 border-(--primary-background)' : 'text-(--text-secondary)'
                                        }`}
                                >
                                    {link.active && <span className="text-lg leading-none">•</span>}
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        {/* Mobile Menu Button */}
                        <div className="xl:hidden w-full flex justify-start">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-(--text-secondary)">
                                {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Dropdown */}
                    {isMenuOpen && (
                        <div className="xl:hidden flex flex-col gap-2 pb-4">
                            {navLinks.map((link, idx) => (
                                <a
                                    key={idx}
                                    href={link.href}
                                    className={`text-lg font-medium py-2 px-4 rounded hover:bg-gray-50 text-(--text-secondary) ${link.active ? 'text-(--primary-background)' : ''
                                        }`}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Header;
