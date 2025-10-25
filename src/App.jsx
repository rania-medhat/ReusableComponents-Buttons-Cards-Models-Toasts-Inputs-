import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ButtonsPage from './pages/ButtonsPage'
import InputsPage from './pages/InputsPage'
import CardsPage from './pages/CardsPage'
import ModalPage from './pages/ModalPage'
import ToastsPage from './pages/ToastsPage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <main className="max-w-5xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<div><h1 className="text-2xl font-bold">Welcome to the UI Kit</h1><p className="mt-2 text-slate-600">Use the navbar to open component examples.</p></div>} />
            <Route path="/buttons" element={<ButtonsPage />} />
            <Route path="/inputs" element={<InputsPage />} />
            <Route path="/cards" element={<CardsPage />} />
            <Route path="/modal" element={<ModalPage />} />
            <Route path="/toasts" element={<ToastsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
