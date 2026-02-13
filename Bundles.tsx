import React from 'react';
import { Gift, Zap } from 'lucide-react';

const Bundles: React.FC = () => {
  return (
    <section id="bundles" className="py-24 max-w-7xl mx-auto px-6">
      <div className="bg-[#5D4037] rounded-[60px] p-12 md:p-24 overflow-hidden relative text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -ml-20 -mb-20"></div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <Zap className="w-6 h-6 text-pink-300 fill-pink-300" />
              <span className="uppercase tracking-widest font-bold text-sm text-pink-200">Exclusive Bundle Offer</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-serif leading-tight">
              Buy 3 Get <br />
              <span className="italic text-pink-300">1 For Free</span>
            </h2>
            
            <p className="text-lg text-white/70 max-w-md font-light">
              Mix and match your favorites! Add any 4 items to your cart and the discount applies automatically. Perfect for gifts or stocking up.
            </p>

            <button className="px-10 py-5 bg-white text-[#5D4037] rounded-full font-bold hover:bg-pink-100 transition-all shadow-xl flex items-center gap-3 mx-auto lg:mx-0">
              <Gift className="w-5 h-5" />
              Build Your Bundle
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img 
              src="https://i.ibb.co/DHy4KC5R/Chiffon-Neon-Pop.png" 
              className="w-full aspect-square object-cover rounded-3xl transform rotate-2 hover:rotate-0 transition-transform" 
              alt="Bundle 1" 
            />
            <img 
              src="https://i.ibb.co/1thtq4jJ/Glam-Shimmer-Bundle.png" 
              className="w-full aspect-square object-cover rounded-3xl transform -rotate-3 hover:rotate-0 transition-transform" 
              alt="Bundle 2" 
            />
            <img 
              src="https://i.ibb.co/rKftVNYV/Coordinated-Pattern-Mix.png" 
              className="w-full aspect-square object-cover rounded-3xl transform -rotate-1 hover:rotate-0 transition-transform" 
              alt="Bundle 3" 
            />
            <img 
              src="https://i.ibb.co/HjSg47V/Linen-Earth-Neutrals.png" 
              className="w-full aspect-square object-cover rounded-3xl transform rotate-6 hover:rotate-0 transition-transform" 
              alt="Bundle 4" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bundles;