"use client";

import React, { useState } from 'react';
import AccordionItem from '../ui/Accordion';
import { usePathname } from 'next/navigation';

interface FAQ {
    question: string;
    answer: string;
}

interface FAQSectionProps {
    faqs: FAQ[];
    margin?: string;
}

const FAQSection: React.FC<FAQSectionProps> = ({ faqs, margin }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const pathname = usePathname()

    return (
        <section className={`w-full bg-(--bg-quinary) py-12 sm:py-16 lg:py-20 ${margin}`}>
            <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-(--text-primary)">
                        Frequently Asked Questions
                    </h2>
                </div>

                {/* FAQ List */}
                <div className="max-w-4xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem
                            key={index}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === index}
                            onToggle={() => toggleFAQ(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
