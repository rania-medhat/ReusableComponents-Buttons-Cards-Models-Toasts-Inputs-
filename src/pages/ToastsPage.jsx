import React, { useState } from 'react'
import Toast from '../components/Toast'
import Button from '../components/Button'

export default function ToastsPage() {
  const [toasts, setToasts] = useState([])
  function push(msg, type) {
    const id = Date.now().toString()
    setToasts((s) => [...s, { id, message: msg, type }])
  }
  function remove(id) { setToasts((s) => s.filter(t => t.id !== id)) }

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Toasts</h2>
      <div className="flex gap-3 mb-4">
        <Button onClick={() => push('Info message', 'info')}>Info</Button>
        <Button onClick={() => push('Success message', 'success')}>Success</Button>
        <Button onClick={() => push('Error message', 'error')}>Error</Button>
      </div>
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {toasts.map(t => (
          <Toast key={t.id} id={t.id} message={t.message} type={t.type} onClose={remove} />
        ))}
      </div>
    </div>
  )
}
