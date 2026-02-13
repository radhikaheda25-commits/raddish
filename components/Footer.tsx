
import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-pink-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
              <span className="font-serif text-2xl font-bold text-pink-400">L</span>
            </div>
            <h2 className="text-xl font-serif font-bold text-soft-brown">Luna Loops</h2>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Premium handmade scrunchies for the modern woman. Designed to protect your hair and complete your look.
          </p>
          <div className="flex gap-4">
            <Instagram className="w-5 h-5 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
            <Twitter className="w-5 h-5 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
            <Facebook className="w-5 h-5 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h3 className="font-bold text-soft-brown mb-6">Shop</h3>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><a href="#" className="hover:text-pink-400 transition-colors">New Arrivals</a></li>
            <li><a href="#" className="hover:text-pink-400 transition-colors">Satin Collection</a></li>
            <li><a href="#" className="hover:text-pink-400 transition-colors">Velvet Collection</a></li>
            <li><a href="#" className="hover:text-pink-400 transition-colors">Bundle Builder</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-soft-brown mb-6">Support</h3>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><a href="#" className="hover:text-pink-400 transition-colors">Track Order</a></li>
            <li><a href="#" className="hover:text-pink-400 transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-pink-400 transition-colors">Return Policy</a></li>
            <li><a href="#" className="hover:text-pink-400 transition-colors">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-soft-brown mb-6">Contact</h3>
          <ul className="space-y-4 text-sm text-gray-500">
            <li>hello@lunaloops.com</li>
            <li>(555) 123-4567</li>
            <li>123 Pastel Lane, <br />Aesthetic City, AC 90210</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-pink-50 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest text-gray-400 font-bold">
        <p>© 2024 LUNA LOOPS. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Accessibility</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
