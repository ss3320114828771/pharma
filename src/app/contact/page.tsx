// src/app/contact/page.tsx
import Link from 'next/link';

export default function ContactPage() {
  const socials = [
    { name: 'YouTube', url: 'https://youtube.com', color: 'bg-[#FF0000]', shadow: 'shadow-red-200' },
    { name: 'WhatsApp', url: 'https://wa.me/yournumber', color: 'bg-[#25D366]', shadow: 'shadow-green-200' },
    { name: 'Facebook', url: 'https://facebook.com', color: 'bg-[#1877F2]', shadow: 'shadow-blue-200' },
    { name: 'GitHub', url: 'https://github.com', color: 'bg-[#333333]', shadow: 'shadow-gray-300' },
  ];

  return (
    <main className="min-h-screen pt-32 pb-20 bg-slate-50 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black mb-4 animate-rgb-text">Get In Touch</h1>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Have questions about pharmacy education or our services? Contact Sajid and the team today.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Left Side: Contact Form with RGB Border */}
          <div className="relative group">
            <div className="absolute -inset-1 animate-rgb-bg rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Full Name</label>
                  <input type="text" className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Sajid..." />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Email Address</label>
                  <input type="email" className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="email@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Message</label>
                  <textarea rows={4} className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="How can we help you?"></textarea>
                </div>
                <button className="w-full py-4 rounded-xl bg-black text-white font-bold hover:bg-gray-800 transition transform active:scale-95 shadow-lg">
                  Submit Feedback
                </button>
              </form>
            </div>
          </div>

          {/* Right Side: Social Media Links & Contact Info */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold mb-6">Our Social Network</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socials.map((social) => (
                  <a 
                    key={social.name} 
                    href={social.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`${social.color} ${social.shadow} text-white px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl`}
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Direct Contact Info Card */}
            <div className="bg-white p-8 rounded-4xl border border-gray-100 shadow-lg">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">📍</div>
                  <p className="text-gray-700 font-medium">123 Pharma Street, Medical Zone</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center font-bold">📧</div>
                  <p className="text-gray-700 font-medium">sajid@pharmacy-platform.com</p>
                </div>
              </div>
            </div>

            {/* Home Navigation Button */}
            <Link href="/" className="inline-block text-center bg-white border-2 border-slate-900 text-slate-900 px-8 py-3 rounded-xl font-bold hover:bg-slate-900 hover:text-white transition">
              ← Back to Main Page
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}