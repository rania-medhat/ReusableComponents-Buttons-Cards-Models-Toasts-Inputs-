import React from 'react'
import Button from '../components/Button'
import { FaCoffee } from 'react-icons/fa'

export default function ButtonsPage() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Buttons</h2>
      <div className="flex gap-3 flex-wrap">
        <Button>Default</Button>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button leftIcon={<FaCoffee />}>With icon</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
      </div>
    </div>
  )
}
