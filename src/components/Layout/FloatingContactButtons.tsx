'use client';
import { FaWhatsapp } from 'react-icons/fa';
import Link from 'next/link';
import { IoMdCall } from 'react-icons/io';
import { useAppSelector } from '@/store/hooks';

const FloatingContactButtons = () => {

    const { contactInfo } = useAppSelector((state) => state.contactInfo);
    const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

    return (
        <div className="fixed bottom-20 right-6 z-[9999] flex flex-col gap-4 pointer-events-none items-end">
            <div className="flex flex-col gap-4 pointer-events-auto items-end">

                {/* WhatsApp Button */}
                <Link
                    href={`https://wa.me/8866201010`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center"
                    aria-label="Chat on WhatsApp"
                >
                    {/* Label Pill */}
                    <div className="mr-5 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300 ease-out pointer-events-none">
                        <div className="bg-white text-[#2d3a4b] px-4 py-1.5 rounded-2xl shadow-[0_0_10px_rgba(0,0,0,0.15)] font-bold text-base whitespace-nowrap relative border border-gray-100/50">
                            Whatsapp
                            {/* Arrow/Pointer */}
                            <div className="absolute right-[-7px] top-1/2 -translate-y-1/2 w-0 h-0 border-y-[7px] border-y-transparent border-l-[8px] border-l-white"></div>
                        </div>
                    </div>

                    {/* Circular Icon */}
                    <div className="w-[55px] h-[55px] bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_10px_25px_rgba(37,211,102,0.4)] transition-transform duration-300 group-hover:scale-110">
                        <FaWhatsapp className='w-7 h-7' />
                    </div>
                </Link>
                {/* Call Button */}
                <Link
                    href={`tel:${info?.phoneNumber || '+91 88662 01010'}`}
                    className="group relative flex items-center"
                    aria-label="Call Us"
                >
                    {/* Label Pill */}
                    <div className="mr-5 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300 ease-out pointer-events-none">
                        <div className="bg-white text-[#2d3a4b] px-4 py-1.5 rounded-2xl shadow-[0_0_10px_rgba(0,0,0,0.15)] font-bold text-base whitespace-nowrap relative border border-gray-100/50">
                            Call Now
                            {/* Arrow/Pointer */}
                            <div className="absolute right-[-7px] top-1/2 -translate-y-1/2 w-0 h-0 border-y-[7px] border-y-transparent border-l-[8px] border-l-white"></div>
                        </div>
                    </div>

                    {/* Circular Icon */}
                    <div className="w-[55px] h-[55px] bg-[#ba2028] text-white rounded-full flex items-center justify-center shadow-[0_10px_25px_rgba(186,32,40,0.4)] transition-transform duration-300 group-hover:scale-110">
                        <IoMdCall className='w-7 h-7' />
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default FloatingContactButtons;
