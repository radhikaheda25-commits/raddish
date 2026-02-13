
import React from 'react';
import { ShoppingBag, Search, Menu, Heart } from 'lucide-react';

interface HeaderProps {
  onCartClick: () => void;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ onCartClick, cartCount }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-soft-pink">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4 lg:hidden">
          <Menu className="w-6 h-6 text-soft-brown cursor-pointer" />
        </div>

        <div className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide uppercase text-soft-brown">
          <a href="#shop" className="hover:text-pink-400 transition-colors">Shop All</a>
          <a href="#bundles" className="hover:text-pink-400 transition-colors">Bundles</a>
          <a href="#about" className="hover:text-pink-400 transition-colors">Our Story</a>
        </div>

        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center group-hover:bg-pink-200 transition-colors">
            <span className="font-serif text-2xl font-bold text-pink-400">L</span>
          </div>
          <h1 className="text-xl font-serif font-bold tracking-tight text-soft-brown group-hover:text-pink-400 transition-colors">Luna Loops</h1>
        </div>

        <div className="flex items-center gap-4">
          <Search className="w-5 h-5 text-soft-brown cursor-pointer hidden md:block" />
          <Heart className="w-5 h-5 text-soft-brown cursor-pointer hidden md:block" />
          <button 
            onClick={onCartClick}
            className="relative p-2 hover:bg-pink-50 rounded-full transition-colors group"
          >
            <ShoppingBag className="w-6 h-6 text-soft-brown group-hover:text-pink-400 transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-400 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
