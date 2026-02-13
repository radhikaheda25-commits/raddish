
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden pt-16">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.ibb.co/XZmwCv8C/Satin-Scrunchie-Concept.png" 
          alt="Luna Loops Aesthetic Background" 
          className="w-full h-full object-cover opacity-20 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pastel-cream via-pastel-cream/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="inline-block px-4 py-1 rounded-full bg-pink-100 text-pink-500 text-xs font-bold uppercase tracking-widest animate-pulse">
              New Collection Out Now
            </span>
            <h2 className="text-6xl md:text-8xl font-serif leading-tight text-soft-brown">
              Cute Hair Days, <br />
              <span className="italic text-pink-400 underline decoration-pink-200 decoration-4 underline-offset-8">Every Day</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-md font-light leading-relaxed">
              Handmade premium scrunchies designed to be gentle on your locks while keeping you stylish. Join our 10,000+ happy loopers.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-10 py-5 bg-[#5D4037] text-white rounded-full font-bold hover:bg-[#3E2723] transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2 group">
              Shop Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-10 py-5 bg-white text-soft-brown border-2 border-[#5D4037]/10 rounded-full font-bold hover:bg-pink-50 transition-all">
              View Bundles
            </button>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <img key={i} src={`https://picsum.photos/seed/${i+10}/40/40`} className="w-8 h-8 rounded-full border-2 border-white" alt="User" />
              ))}
            </div>
            <p><strong>4.9/5 stars</strong> from 2k+ reviews</p>
          </div>
        </div>

        <div className="hidden md:flex justify-end">
           <div className="relative group">
              <div className="absolute -inset-4 bg-pink-100/50 rounded-full blur-2xl group-hover:bg-pink-200/50 transition-colors"></div>
              <img 
                src="https://i.ibb.co/XZmwCv8C/Satin-Scrunchie-Concept.png" 
                alt="Featured Scrunchie" 
                className="relative w-96 h-96 object-cover rounded-[60px] shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl space-y-2 animate-bounce-subtle">
                <p className="text-xs font-bold text-pink-400 uppercase tracking-tighter">Best Seller</p>
                <p className="font-serif text-lg leading-none">Midnight Satin</p>
                <p className="text-sm font-bold text-gray-400">₹299.00</p>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
