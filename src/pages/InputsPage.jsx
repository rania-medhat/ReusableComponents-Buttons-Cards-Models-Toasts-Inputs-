import React, { useState } from 'react'
import Input from '../components/Input'

export default function InputsPage() {
  const [val, setVal] = useState('')
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Inputs</h2>
      <div className="max-w-md space-y-4">
        <Input label="Name" value={val} onChange={(e) => setVal(e.target.value)} placeholder="Type name" required />
        <Input label="Email" error="Please enter a valid email" />
        <Input label="Phone" success="Looks good" />
        <Input label="Disabled" disabled value="Can't edit" />
      </div>
    </div>
  )
}
