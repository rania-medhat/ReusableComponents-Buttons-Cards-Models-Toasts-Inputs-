import React from 'react'

export default function Card({ title, subtitle, image, children, footer, className }) {
  return (
    <div className={`rounded-lg border bg-white shadow-sm overflow-hidden ${className || ''}`}>
      {image && <img src={image} alt={title || 'card-image'} className="w-full h-44 object-cover" />}
      <div className="p-4">
        {(title || subtitle) && (
          <div className="mb-2">
            {title && <h3 className="text-lg font-semibold">{title}</h3>}
            {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
          </div>
        )}
        <div className="text-sm text-slate-700">{children}</div>
      </div>
      {footer && <div className="p-3 border-t bg-slate-50">{footer}</div>}
    </div>
  )
}
