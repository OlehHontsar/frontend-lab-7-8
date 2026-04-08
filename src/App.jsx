// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'


import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Gallery from './pages/Gallery';
import AdminInventory from './pages/AdminInventory';
import Favorites from './pages/Favorites';

export default function App() {
  return (
    <BrowserRouter>
      <nav className="flex justify-between items-center px-10 py-5 bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="text-xl font-black tracking-tighter text-blue-600">STOCK_MASTER</div>
        <div className="flex gap-8 font-semibold text-gray-600">
          <Link to="/" className="hover:text-blue-600 transition">ГАЛЕРЕЯ</Link>
          <Link to="/admin" className="hover:text-blue-600 transition">АДМІНІСТРАЦІЯ</Link>
          <Link to="/favorites" className="hover:text-blue-600 transition text-red-400">УЛЮБЛЕНІ ❤️</Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Gallery />} />
          <Route path="/admin" element={<AdminInventory />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
