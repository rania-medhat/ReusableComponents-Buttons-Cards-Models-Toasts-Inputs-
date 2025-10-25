import React from 'react'
import Card from '../components/Card'
import Button from '../components/Button'

export default function CardsPage() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Cards</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Product" subtitle="Category" image="https://picsum.photos/600/400?random=2" footer={<div className="flex justify-end"><Button size="sm">Buy</Button></div>}>
          <p>Simple product card content shows how to compose a card with footer actions.</p>
        </Card>
        <Card title="Profile" subtitle="Member" image="https://picsum.photos/600/400?random=3">
          <p>Profile info area — cards accept children so you can show flexible content.</p>
        </Card>
      </div>
    </div>
  )
}
