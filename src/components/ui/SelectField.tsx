import React from 'react';

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    options: { value: string | number; label: string }[] | string[];
    placeholder?: string;
    containerClassName?: string;
}

const SelectField: React.FC<SelectFieldProps> = ({
    label,
    options,
    placeholder,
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
            <select
                className={`w-full p-3 rounded border border-gray-300 focus:outline-none focus:border-(--border-brand) bg-(--primary-foreground) ${className}`}
                required={required}
                {...props}
                defaultValue=""
            >
                {placeholder && (
                    <option value="" disabled>
                        {placeholder}
                    </option>
                )}
                {options.map((option, index) => {
                    const value = typeof option === 'string' ? option : option.value;
                    const label = typeof option === 'string' ? option : option.label;
                    return (
                        <option key={index} value={value}>
                            {label}
                        </option>
                    );
                })}
            </select>
        </div>
    );
};

export default SelectField;
