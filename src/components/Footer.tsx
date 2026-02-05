// src/components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  const socialLinks = [
    { name: 'FB', url: 'https://facebook.com', color: 'bg-[#1877F2]' },
    { name: 'WA', url: 'https://wa.me/yournumber', color: 'bg-[#25D366]' },
    { name: 'YT', url: 'https://youtube.com', color: 'bg-[#FF0000]' },
    { name: 'GH', url: 'https://github.com', color: 'bg-[#333]' },
  ];

  return (
    <footer className="relative bg-white border-t border-gray-100 pt-16 pb-8 overflow-hidden">
      {/* Advanced RGB Top Border Decoration */}
      <div className="absolute top-0 left-0 w-full h-1.5 animate-rgb-bg opacity-80"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black tracking-tighter animate-rgb-text">
              SAJID PHARMACY
            </h2>
            <p className="text-gray-500 leading-relaxed">
              Leading the digital transformation in pharmacy education and community healthcare services.
            </p>
            {/* Boxed Social Icons */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className={`${social.color} w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-lg hover:scale-110 active:scale-95 transition-all`}
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links - Blue Accents */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-widest">Navigation</h3>
            <ul className="space-y-4">
              <li><Link href="/" className="text-gray-600 hover:text-blue-600 font-medium transition">Home Gallery</Link></li>
              <li><Link href="/about" className="text-gray-600 hover:text-blue-600 font-medium transition">Pharmacy Scope</Link></li>
              <li><Link href="/services" className="text-gray-600 hover:text-blue-600 font-medium transition">Health Services</Link></li>
            </ul>
          </div>

          {/* Articles - Purple Accents */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-widest">Latest Articles</h3>
            <ul className="space-y-4">
              <li className="group cursor-pointer">
                <p className="text-xs text-purple-600 font-bold">FEBRUARY 2026</p>
                <p className="text-gray-600 group-hover:text-purple-600 transition">Evolution of Drug Safety</p>
              </li>
              <li className="group cursor-pointer">
                <p className="text-xs text-purple-600 font-bold">JANUARY 2026</p>
                <p className="text-gray-600 group-hover:text-purple-600 transition">Clinical Trial Basics</p>
              </li>
            </ul>
          </div>

          {/* Contact - Orange Accents */}
          <div className="bg-orange-50 p-6 rounded-4xl border border-orange-100">
            <h3 className="font-bold text-orange-900 mb-4">Support Hub</h3>
            <p className="text-sm text-orange-800 mb-4">Need urgent pharmaceutical advice?</p>
            <Link href="/contact" className="block text-center bg-orange-500 text-white py-3 rounded-xl font-bold shadow-orange-200 shadow-lg hover:bg-orange-600 transition">
              Message Sajid
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© 2026 Sajid Pharmacy Platform. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-slate-900 cursor-pointer transition">Privacy Policy</span>
            <span className="hover:text-slate-900 cursor-pointer transition">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}