// src/app/suggestions/page.tsx
"use client"; // Required for interactivity (state/clicks)

import { useState } from 'react';
import Link from 'next/link';

export default function SuggestionsPage() {
  const [category, setCategory] = useState('Service');

  const categories = [
    { name: 'Service', color: 'bg-blue-600', shadow: 'shadow-blue-200' },
    { name: 'Medicine', color: 'bg-emerald-600', shadow: 'shadow-emerald-200' },
    { name: 'Education', color: 'bg-purple-600', shadow: 'shadow-purple-200' },
    { name: 'Website', color: 'bg-orange-600', shadow: 'shadow-orange-200' },
  ];

  return (
    <main className="min-h-screen pt-32 pb-20 bg-slate-50 px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black mb-4">Customer <span className="animate-rgb-text">Suggestions</span></h1>
          <p className="text-gray-600 text-lg">Your feedback helps Sajid Pharmacy reach new heights of excellence.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Left Column: Form Section */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold mb-6 text-slate-800">Submit Your Feedback</h3>
              
              {/* Category Selector - Boxed & Separated Buttons */}
              <div className="mb-8">
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Select Category</label>
                <div className="flex flex-wrap gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      onClick={() => setCategory(cat.name)}
                      className={`${cat.color} ${cat.shadow} text-white px-6 py-2 rounded-xl font-bold transition-all transform hover:scale-105 active:scale-95 ${
                        category === cat.name ? 'ring-4 ring-offset-2 ring-slate-900 shadow-2xl' : 'opacity-60'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-700">Display Name</label>
                    <input type="text" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 transition outline-none" placeholder="Enter name" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-700">Subject</label>
                    <input type="text" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 transition outline-none" placeholder="Suggestion topic" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 text-gray-700">Your Suggestion</label>
                  <textarea rows={5} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 transition outline-none" placeholder="Describe how we can improve..."></textarea>
                </div>
                
                <button className="w-full py-5 rounded-2xl bg-black text-white font-black text-lg hover:bg-gray-800 shadow-2xl transition transform active:scale-95">
                  POST SUGGESTION
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Recent Activity & RGB Info Box */}
          <div className="space-y-6">
            <div className="bg-slate-900 text-white p-8 rounded-4xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 blur-[80px] opacity-50"></div>
              <h3 className="text-xl font-bold mb-4 relative z-10">Why suggest?</h3>
              <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                At Sajid Pharmacy, we believe the best innovations come from our community. Whether it's a new 
                delivery feature or a request for a specific pharmaceutical article, we listen.
              </p>
            </div>

            {/* Simulated Live Feed */}
            <div className="bg-white p-6 rounded-4xl border border-gray-100 shadow-lg">
              <h4 className="font-bold mb-4 text-blue-600 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping"></span>
                Community Feed
              </h4>
              <div className="space-y-4">
                <div className="border-b pb-3 border-slate-50">
                  <p className="text-xs font-bold text-gray-400">User_492 suggested:</p>
                  <p className="text-sm text-slate-700">"Add more articles on herbal medicine."</p>
                </div>
                <div className="border-b pb-3 border-slate-50">
                  <p className="text-xs font-bold text-gray-400">MedStudent_Sajid suggested:</p>
                  <p className="text-sm text-slate-700">"Interactive quiz for pharmacy scope."</p>
                </div>
              </div>
            </div>

            {/* Back Home Button with RGB Glow */}
            <div className="relative group">
               <div className="absolute -inset-1 animate-rgb-bg blur opacity-40 rounded-2xl"></div>
               <Link href="/" className="relative block text-center bg-white py-4 rounded-2xl font-black text-slate-900 shadow-xl group-hover:scale-105 transition">
                 ← BACK TO HOME
               </Link>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}