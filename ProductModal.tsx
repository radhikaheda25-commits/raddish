
import React from 'react';
import { X, Star, ShoppingBag, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[80] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={onClose}
      />
      <div className={`fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl bg-white z-[90] shadow-2xl rounded-[60px] transition-all duration-500 ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'} overflow-hidden flex flex-col md:flex-row max-h-[90vh]`}>
        <div className="md:w-1/2 relative bg-gray-50 flex items-center justify-center p-8 overflow-hidden group">
          <img src={product.image} className="w-full h-full object-cover rounded-[40px] shadow-lg transform group-hover:scale-105 transition-transform duration-1000" alt={product.name} />
          <button onClick={onClose} className="absolute top-6 left-6 p-3 bg-white/80 backdrop-blur shadow-sm rounded-full md:hidden">
            <X className="w-6 h-6 text-soft-brown" />
          </button>
        </div>

        <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center space-y-8 overflow-y-auto">
          <button onClick={onClose} className="absolute top-8 right-8 p-2 hover:bg-pink-50 rounded-full transition-colors hidden md:block">
            <X className="w-6 h-6 text-gray-400" />
          </button>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="uppercase text-xs tracking-widest text-pink-400 font-bold">{product.category}</span>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-pink-400 text-pink-400" />
                <span className="text-sm font-bold text-soft-brown">4.9</span>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-soft-brown leading-tight">{product.name}</h2>
            <p className="text-3xl font-bold text-gray-400">₹{product.price.toFixed(2)}</p>
          </div>

          <div className="space-y-6">
            <p className="text-gray-500 leading-relaxed font-light">{product.description}</p>
            
            <div className="p-6 bg-pink-50/50 rounded-3xl space-y-2 border border-pink-100/50">
              <p className="text-xs font-bold uppercase tracking-widest text-pink-500">Care Details</p>
              <p className="text-sm text-gray-600 font-light">{product.careDetails}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => { onAddToCart(product); onClose(); }}
              className="flex-1 py-5 bg-[#5D4037] text-white rounded-full font-bold hover:bg-[#3E2723] transition-all shadow-xl flex items-center justify-center gap-3"
            >
              <ShoppingBag className="w-5 h-5" />
              Add to Bag
            </button>
            <button className="p-5 border border-pink-100 rounded-full hover:bg-pink-50 transition-colors text-pink-400">
              <Heart className="w-6 h-6" />
            </button>
          </div>
          
          <p className="text-[10px] text-center text-gray-400 uppercase tracking-[0.2em]">Free shipping on orders over ₹999</p>
        </div>
      </div>
    </>
  );
};

export default ProductModal;
