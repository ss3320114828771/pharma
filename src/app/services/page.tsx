// src/app/services/page.tsx
import Link from 'next/link';

const services = [
  {
    title: "Clinical Pharmacy",
    desc: "Expert medication therapy management and patient-centered clinical consultations to ensure optimal health outcomes.",
    icon: "💊",
    color: "border-t-blue-500",
    bg: "bg-blue-50"
  },
  {
    title: "Drug Information",
    desc: "Providing evidence-based information on drug interactions, side effects, and therapeutic uses to healthcare professionals.",
    icon: "📚",
    color: "border-t-emerald-500",
    bg: "bg-emerald-50"
  },
  {
    title: "Compounding",
    desc: "Customized medication formulations tailored to individual patient needs, including specialized dosage forms.",
    icon: "🧪",
    color: "border-t-purple-500",
    bg: "bg-purple-50"
  },
  {
    title: "Health Screenings",
    desc: "Regular monitoring of blood pressure, glucose levels, and cholesterol to prevent chronic pharmaceutical complications.",
    icon: "🩺",
    color: "border-t-rose-500",
    bg: "bg-rose-50"
  },
  {
    title: "Regulatory Advice",
    desc: "Consultancy on drug safety regulations, forensic pharmacy laws, and pharmaceutical ethics compliance.",
    icon: "⚖️",
    color: "border-t-orange-500",
    bg: "bg-orange-50"
  },
  {
    title: "Online Consultations",
    desc: "Digital pharmacy support and medication counseling from the comfort of your home via our secure portal.",
    icon: "💻",
    color: "border-t-cyan-500",
    bg: "bg-cyan-50"
  }
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Animated Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-[0.2em] text-blue-600 uppercase mb-3">Our Expertise</h2>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6">
            Professional <span className="animate-rgb-text">Pharmacy Services</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Sajid’s Pharmacy Platform provides a comprehensive suite of healthcare solutions 
            designed for the modern medical landscape.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`group bg-white p-10 rounded-[2.5rem] border-t-8 ${service.color} shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300`}
            >
              <div className={`w-16 h-16 ${service.bg} rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Multi-Colored Separated Navigation Buttons */}
        <div className="mt-24 bg-white p-12 rounded-[3rem] shadow-xl border border-gray-100 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 animate-rgb-bg"></div>
          
          <h2 className="text-3xl font-bold mb-8">Need a Custom Healthcare Solution?</h2>
          
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/contact">
              <button className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold shadow-[0_10px_20px_rgba(16,185,129,0.3)] hover:scale-105 active:scale-95 transition-all">
                Contact Specialist
              </button>
            </Link>
            
            <Link href="/suggestions">
              <button className="bg-orange-500 text-white px-8 py-4 rounded-2xl font-bold shadow-[0_10px_20px_rgba(249,115,22,0.3)] hover:scale-105 active:scale-95 transition-all">
                Give Feedback
              </button>
            </Link>
            
            <Link href="/login">
              <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-[0_10px_20px_rgba(79,70,229,0.3)] hover:scale-105 active:scale-95 transition-all">
                Client Portal
              </button>
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
}