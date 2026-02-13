
import React, { useState } from 'react';
import { PRODUCTS } from '../constants.tsx';
import { Product, Category } from '../types';
import { Eye, Plus } from 'lucide-react';

interface FeaturedProductsProps {
  onAddToCart: (p: Product) => void;
  onOpenQuickView: (p: Product) => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onAddToCart, onOpenQuickView }) => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const categories: (Category | 'All')[] = ['All', 'Satin', 'Velvet', 'Organza', 'Cotton'];

  return (
    <section id="shop" className="py-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif text-soft-brown">Our Collection</h2>
          <p className="text-gray-500 max-w-sm">Explore our curated range of fabrics designed for every mood and every hair type.</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat 
                ? 'bg-[#5D4037] text-white shadow-lg' 
                : 'bg-white text-soft-brown hover:bg-pink-50 border border-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-10">
        {filteredProducts.map(product => (
          <div key={product.id} className="group relative flex flex-col">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[40px] bg-gray-100 shadow-sm">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              {product.isPopular && (
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-pink-500 shadow-sm">
                  Trending
                </div>
              )}
              
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button 
                  onClick={() => onOpenQuickView(product)}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all delay-75 hover:bg-pink-50"
                >
                  <Eye className="w-5 h-5 text-soft-brown" />
                </button>
                <button 
                  onClick={() => onAddToCart(product)}
                  className="w-12 h-12 bg-pink-400 rounded-full flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all delay-150 hover:bg-pink-500 text-white"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-1 text-center">
              <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">{product.category}</p>
              <h3 className="text-xl font-serif text-soft-brown group-hover:text-pink-500 transition-colors">
                {product.name}
              </h3>
              <p className="font-bold text-gray-600">₹{product.price.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
