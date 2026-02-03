import React from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    containerClassName?: string;
}

const TextArea: React.FC<TextAreaProps> = ({
    label,
    className = '',
    containerClassName = '',
    required,
    rows = 4,
    ...props
}) => {
    return (
        <div className={containerClassName}>
            {label && (
                <label className="block text-sm font-bold text-(--text-secondary) mb-2">
                    {label} {required && '*'}
                </label>
            )}
            <textarea
                className={`w-full p-3 rounded-lg border bg-(--bg-primary) border-gray-300 focus:outline-none focus:border-(--border-brand) placeholder:text-gray-400 ${className}`}
                required={required}
                rows={rows}
                {...props}
            />
        </div>
    );
};

export default TextArea;
