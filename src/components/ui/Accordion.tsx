"use client";

import React from 'react';
import { Plus, Minus } from 'lucide-react';

interface AccordionItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onToggle: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ question, answer, isOpen, onToggle }) => {
    return (
        <div className="border-b border-[#00000033] overflow-hidden">
            {/* Question */}
            <button
                onClick={onToggle}
                className="w-full flex items-center justify-between py-4 text-left transition-colors"
            >
                <h3 className="text-base sm:text-lg font-semibold text-(--text-secondary)">
                    {question}
                </h3>
                <div className="shrink-0">
                    {isOpen ? (
                        <Minus className="w-5 h-5 text-(--text-secondary)" />
                    ) : (
                        <Plus className="w-5 h-5 text-(--text-secondary)" />
                    )}
                </div>
            </button>

            {/* Answer */}
            <div
                className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
            >
                <div className="overflow-hidden">
                    <div className="px-6 pb-6">
                        <p 
                            className="text-sm sm:text-base font-opensans text-(--text-muted) leading-relaxed whitespace-pre-line prose max-w-none"
                            dangerouslySetInnerHTML={{ __html: answer }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccordionItem;
