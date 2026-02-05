// src/app/about/page.tsx
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Dynamic RGB Header Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        {/* The Advanced RGB Background Animation */}
        <div className="absolute inset-0 animate-rgb-bg opacity-90"></div>
        
        {/* Overlay for glassmorphism effect */}
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-black text-white drop-shadow-2xl mb-6">
            About Our Mission
          </h1>
          <p className="text-white/90 text-xl max-w-2xl mx-auto font-medium backdrop-blur-sm bg-black/10 p-4 rounded-2xl">
            Bridging the gap between clinical excellence and pharmaceutical innovation under the guidance of Sajid.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-6xl mx-auto px-6 -mt-20 relative z-20 pb-20">
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Article 1: Introduction to Pharmacy */}
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow">
            <div className="inline-block px-4 py-1 rounded-full bg-blue-100 text-blue-600 font-bold text-sm mb-4">
              INTRODUCTION
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">What is Modern Pharmacy?</h2>
            <div className="prose prose-slate leading-relaxed text-slate-600">
              <p className="mb-4">
                Pharmacy is the science and technique of preparing, dispensing, and reviewing drugs and providing additional clinical services. It is a health profession that links health sciences with pharmaceutical sciences and aims to ensure the safe, effective, and affordable use of medicines.
              </p>
              <p>
                In the modern era, a pharmacist is no longer just a "chemist" behind a counter. They are <strong>Medication Management Experts</strong> who collaborate with doctors and patients to optimize health outcomes.
              </p>
            </div>
          </div>

          {/* Article 2: Scope of Pharmacy Education */}
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow">
            <div className="inline-block px-4 py-1 rounded-full bg-emerald-100 text-emerald-600 font-bold text-sm mb-4">
              ACADEMIC SCOPE
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">The Scope of Education</h2>
            <div className="prose prose-slate leading-relaxed text-slate-600">
              <p className="mb-4">
                Pharmacy education has expanded into a multi-disciplinary field. Students today undergo rigorous training in:
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                  <strong>Clinical Pharmacy:</strong> Direct patient care and hospital rounds.
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                  <strong>Pharmacognosy:</strong> Study of medicines derived from natural sources.
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-purple-500"></span>
                  <strong>Pharmaceutics:</strong> The art of turning chemicals into safe medicine.
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-rose-500"></span>
                  <strong>Forensic Pharmacy:</strong> Legal aspects and drug regulations.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Professional Call to Action - Separated Boxed Buttons */}
        <div className="mt-16 flex flex-wrap justify-center gap-6">
          <Link href="/">
            <button className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold shadow-[0_10px_20px_rgba(37,99,235,0.3)] hover:scale-105 active:scale-95 transition-all">
              Return Home
            </button>
          </Link>
          <Link href="/services">
            <button className="bg-purple-600 text-white px-10 py-4 rounded-2xl font-bold shadow-[0_10px_20px_rgba(147,51,234,0.3)] hover:scale-105 active:scale-95 transition-all">
              Our Services
            </button>
          </Link>
          <Link href="/contact">
            <button className="bg-orange-500 text-white px-10 py-4 rounded-2xl font-bold shadow-[0_10px_20px_rgba(249,115,22,0.3)] hover:scale-105 active:scale-95 transition-all">
              Contact Sajid
            </button>
          </Link>
        </div>
      </section>

      {/* Footer Decoration */}
      <div className="h-2 w-full animate-rgb-bg"></div>
    </main>
  );
}