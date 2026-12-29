'use client';
import { FaWhatsapp } from 'react-icons/fa';
import Link from 'next/link';
import { IoMdCall } from 'react-icons/io';
import { useAppSelector } from '@/store/hooks';

const FloatingContactButtons2 = () => {

    const { contactInfo } = useAppSelector((state) => state.contactInfo);
    const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

    return (
        <div className="fixed bottom-30 right-0 z-[9999] flex flex-col gap-2 pointer-events-none items-end">
            <div className="flex flex-col gap-2 pointer-events-auto items-end">
                {/* Call Button */}
                <Link
                    href={`tel:${info?.phoneNumber || '+91 88662 01010'}`}
                    className="group flex items-center bg-[#007bff] text-white rounded-tl-md rounded-bl-md shadow-lg overflow-hidden transition-all duration-500 ease-in-out w-[56px] md:w-[56px] hover:w-[180px] md:hover:w-[200px] h-12 md:h-12"
                    aria-label="Call Us"
                >
                    <div className="flex items-center justify-center min-w-[56px] md:min-w-[56px] h-full bg-[#007bff]">
                        <IoMdCall className='w-6 h-6 md:w-7 md:h-7' />
                    </div>
                    <div className="bg-[#0056b3] h-full flex items-center px-4 flex-1">
                        <span className="whitespace-nowrap font-bold uppercase tracking-wider text-xs md:text-sm">
                            Call Now
                        </span>
                    </div>
                </Link>

                {/* WhatsApp Button */}
                <Link
                    href={`https://wa.me/918866201010`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center bg-[#25D366] text-white rounded-tl-md rounded-bl-md shadow-lg overflow-hidden transition-all duration-500 ease-in-out w-[56px] md:w-[56px] hover:w-[180px] md:hover:w-[200px] h-12 md:h-12"
                    aria-label="Chat on WhatsApp"
                >
                    <div className="flex items-center justify-center min-w-[56px] md:min-w-[56px] h-full bg-[#25D366]">
                        <FaWhatsapp className='w-6 h-6 md:w-7 md:h-7' />
                    </div>
                    <div className="bg-[#002d5b] h-full flex items-center px-4 flex-1">
                        <span className="whitespace-nowrap font-bold uppercase tracking-wider text-xs md:text-sm">
                            whatsapp
                        </span>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default FloatingContactButtons2;
