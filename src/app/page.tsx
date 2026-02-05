// src/app/page.tsx
export default function Home() {
  return (
    <main className="pt-24 min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-5xl font-extrabold mb-6">Modern Healthcare by Sajid</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Welcome to a new era of digital pharmacy. We combine pharmaceutical expertise with 
            cutting-edge technology to provide seamless healthcare solutions.
          </p>
        </div>
        <div className="relative group">
          <div className="absolute -inset-1 animate-rgb-border rounded-2xl blur opacity-75"></div>
          <img src="/pharm.jpeg" alt="Sajid" className="relative rounded-2xl w-full object-cover h-96 shadow-2xl" />
        </div>
      </section>

      {/* Pharmacy Scope - Advanced RGB Background */}
      <section className="mt-20 py-20 animate-rgb-border text-white px-6">
        <div className="max-w-4xl mx-auto bg-black/40 p-10 rounded-3xl backdrop-blur-lg">
          <h3 className="text-3xl font-bold mb-4">The Scope of Pharmacy Education</h3>
          <p className="leading-relaxed">
            Pharmacy education has evolved from simple compounding to Clinical Pharmacotherapy, 
            Pharmacogenomics, and Regulatory Sciences. Today’s pharmacists are the bridge between 
            diagnosis and recovery, ensuring drug safety and efficacy in a multi-disciplinary 
            healthcare environment.
          </p>
        </div>
      </section>

      {/* Pharmacy Articles Grid */}
      <section className="max-w-7xl mx-auto py-20 px-6 grid md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition">
            <img src={`/pharmacy-${i}.jpeg`} className="rounded-xl mb-4 h-48 w-full object-cover" alt="Medicine" />
            <h4 className="font-bold text-xl mb-2">Clinical Pharmacy Trends</h4>
            <p className="text-sm text-gray-500 italic">Exploring the impact of AI in medication therapy management...</p>
          </div>
        ))}
      </section>
    </main>
  );
}