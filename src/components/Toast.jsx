import React, { useEffect } from 'react'

export default function Toast({ id, message, type = 'info', onClose, duration = 4000 }) {
  useEffect(() => {
    if (duration > 0) {
      const t = setTimeout(() => onClose && onClose(id), duration)
      return () => clearTimeout(t)
    }
  }, [duration, id, onClose])

  const bg = type === 'success' ? 'bg-emerald-600' : type === 'error' ? 'bg-red-600' : 'bg-sky-600'

  return (
    <div className={`rounded-md px-4 py-2 text-white ${bg} shadow-md`}>{message}</div>
  )
}
