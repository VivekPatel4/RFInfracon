import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    containerClassName?: string;
}

const InputField: React.FC<InputFieldProps> = ({
    label,
    className = '',
    containerClassName = '',
    required,
    ...props
}) => {
    return (
        <div className={containerClassName}>
            {label && (
                <label className="block text-sm font-bold text-(--text-secondary) mb-2">
                    {label} {required && '*'}
                </label>
            )}
            <input
                className={`w-full p-3 bg-(--bg-primary) rounded-lg border border-gray-300 focus:outline-none focus:border-(--border-brand) ${className}`}
                required={required}
                {...props}
            />
        </div>
    );
};

export default InputField;
