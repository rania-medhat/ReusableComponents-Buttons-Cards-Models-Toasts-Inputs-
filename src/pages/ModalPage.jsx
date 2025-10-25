import React, { useState } from 'react'
import Modal from '../components/Modal'
import Button from '../components/Button'

export default function ModalPage() {
  const [open, setOpen] = useState(false)
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Modal</h2>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Demo modal">
        <p className="mb-4">This modal is reusable. Place forms or any content here.</p>
        <div className="flex gap-2 justify-end">
          <Button variant="ghost" onClick={() => setOpen(false)}>Close</Button>
        </div>
      </Modal>
    </div>
  )
}
