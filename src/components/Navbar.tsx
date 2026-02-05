// src/components/Navbar.tsx
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-green-600 to-blue-600">
          Sajid Pharmacy
        </h1>
        <div className="hidden md:flex gap-4">
          <Link href="/" className="px-4 py-2 rounded-xl bg-blue-500 text-white hover:scale-105 transition">Home</Link>
          <Link href="/about" className="px-4 py-2 rounded-xl bg-purple-500 text-white hover:scale-105 transition">Scope</Link>
          <Link href="/services" className="px-4 py-2 rounded-xl bg-pink-500 text-white hover:scale-105 transition">Services</Link>
          <Link href="/login" className="px-4 py-2 rounded-xl bg-orange-500 text-white hover:scale-105 transition">Login</Link>
        </div>
      </div>
    </nav>
  );
}