import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    containerClassName?: string;
}

const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(({
    label,
    className = '',
    containerClassName = '',
    required,
    ...props
}, ref) => {
    return (
        <div className={containerClassName}>
            {label && (
                <label className="block text-sm font-bold text-(--text-secondary) mb-2">
                    {label} {required && '*'}
                </label>
            )}
            <input
                ref={ref}
                className={`w-full p-3 bg-(--bg-primary) rounded-lg border border-gray-300 focus:outline-none focus:border-(--border-brand) placeholder:text-gray-400 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [appearance:textfield] ${className}`}
                onWheel={(e) => e.currentTarget.blur()}
                required={required}
                {...props}
                onKeyDown={(e) => {
                    if (props.type === 'number' && ['e', 'E', '.'].includes(e.key)) {
                        e.preventDefault();
                    }
                    props.onKeyDown?.(e);
                }}
                onInput={(e) => {
                    if (props.type === 'number' && props.maxLength && e.currentTarget.value.length > props.maxLength) {
                        e.currentTarget.value = e.currentTarget.value.slice(0, props.maxLength);
                    }
                    props.onInput?.(e);
                }}
            />
        </div>
    );
});

InputField.displayName = 'InputField';

export default InputField;
