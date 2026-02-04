'use client';
import { FaWhatsapp } from 'react-icons/fa';
import Link from 'next/link';
import { IoMdCall } from 'react-icons/io';
import { useAppSelector } from '@/store/hooks';

const FloatingContactButtons = () => {

    const { contactInfo } = useAppSelector((state) => state.contactInfo);
    const info = contactInfo && contactInfo.length > 0 ? contactInfo[0] : null;

    return (
        <div className="fixed bottom-6 left-0 right-0 z-50 pointer-events-none">
            <div className="container mx-auto w-full px-6 flex justify-end">
                <div className="flex flex-col gap-3 pointer-events-auto">
                    {/* WhatsApp Button */}
                    <Link
                        href={`https://wa.me/8866201010`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#25D366] text-white p-3.5 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 flex items-center justify-center w-14 h-14 md:w-16 md:h-16 3xl:w-20 3xl:h-20 hover:shadow-xl"
                        aria-label="Chat on WhatsApp"
                    >
                        <FaWhatsapp className='w-8 h-8 md:w-9 md:h-9 3xl:w-10 3xl:h-10' />
                    </Link>
                    {/* Call Button */}
                    <Link
                        href={`tel:${info?.phoneNumber || '+91 88662 01010'}`}
                        className="bg-(--primary-background) border border-white text-white p-3.5 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 flex items-center justify-center w-14 h-14 md:w-16 md:h-16 3xl:w-20 3xl:h-20 hover:shadow-xl"
                        aria-label="Call Us"
                    >
                        <IoMdCall className='w-8 h-8 md:w-9 md:h-9 3xl:w-10 3xl:h-10' />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default FloatingContactButtons;
