// src/app/login/page.tsx
export default function LoginPage() {
  const socials = [
    { name: 'YouTube', color: 'bg-red-600', link: 'https://youtube.com' },
    { name: 'WhatsApp', color: 'bg-green-500', link: 'https://whatsapp.com' },
    { name: 'Facebook', color: 'bg-blue-700', link: 'https://facebook.com' },
    { name: 'GitHub', color: 'bg-gray-900', link: 'https://github.com' }
  ];

  return (
    <div className="min-h-screen pt-32 flex flex-col items-center px-4">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-gray-100">
        <h2 className="text-2xl font-bold text-center mb-8">Join Our Community</h2>
        <div className="space-y-4">
          {socials.map((social) => (
            <a key={social.name} href={social.link} className={`${social.color} block text-center text-white py-3 rounded-xl font-medium shadow-lg hover:brightness-110 transition`}>
              Continue with {social.name}
            </a>
          ))}
        </div>
      </div>

      <div className="mt-12 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl">
        <iframe 
          className="w-full aspect-video"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
          title="Pharmacy Video"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}