import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-sky-600 font-bold">UI Kit</Link>
            <div className="hidden md:flex items-center gap-2">
              <Link to="/buttons" className="text-slate-700 hover:text-slate-900 px-2">Buttons</Link>
              <Link to="/inputs" className="text-slate-700 hover:text-slate-900 px-2">Inputs</Link>
              <Link to="/cards" className="text-slate-700 hover:text-slate-900 px-2">Cards</Link>
              <Link to="/modal" className="text-slate-700 hover:text-slate-900 px-2">Modal</Link>
              <Link to="/toasts" className="text-slate-700 hover:text-slate-900 px-2">Toasts</Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
