
import React, { useState } from 'react';
import { Send } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-24 bg-pastel-lavender/50">
      <div className="max-w-4xl mx-auto px-6 text-center space-y-12">
        <div className="space-y-4">
          <span className="text-pink-500 font-bold tracking-[0.2em] uppercase text-xs">Join our Inner Circle</span>
          <h2 className="text-4xl md:text-5xl font-serif text-soft-brown">Get 10% Off Your First Loop</h2>
          <p className="text-gray-500 text-lg font-light">Be the first to know about new collection drops and hair care tips.</p>
        </div>

        {subscribed ? (
          <div className="bg-white p-8 rounded-[40px] shadow-sm animate-in fade-in zoom-in duration-500">
            <h3 className="text-2xl font-serif text-pink-500 mb-2">You're in! ✨</h3>
            <p className="text-gray-500">Check your inbox for your 10% discount code.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative max-w-lg mx-auto">
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hello@yourhair.com" 
              className="w-full px-8 py-5 rounded-full border border-pink-100 focus:outline-none focus:ring-4 focus:ring-pink-100 transition-all text-soft-brown pr-24"
            />
            <button 
              type="submit"
              className="absolute right-2 top-2 bottom-2 bg-[#5D4037] text-white px-6 rounded-full hover:bg-[#3E2723] transition-all flex items-center justify-center"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Newsletter;
