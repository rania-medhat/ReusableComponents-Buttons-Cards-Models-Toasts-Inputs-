import React from 'react'

export default function Input({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  success,
  required,
  disabled,
  className,
  ...props
}) {
  const base = 'block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2'
  const stateClass = error
    ? 'border-red-300 focus:ring-red-500'
    : success
    ? 'border-green-300 focus:ring-green-500'
    : 'border-slate-300 focus:ring-sky-500'

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`${base} ${stateClass} ${disabled ? 'bg-slate-50 cursor-not-allowed' : 'bg-white'}`}
        aria-invalid={!!error}
        aria-required={!!required}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {success && <p className="mt-1 text-sm text-green-600">{success}</p>}
    </div>
  )
}
