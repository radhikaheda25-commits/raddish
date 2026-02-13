
import React from 'react';
import { X, ShoppingBag, Trash2, Minus, Plus, Zap } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemove }) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  // Buy 3 Get 1 Free Logic
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const freeItemsCount = Math.floor(itemCount / 4);
  // Using an average price of ₹299 for the free item discount
  const discountAmount = freeItemsCount * 299;

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={onClose}
      />
      <div className={`fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="p-6 border-b border-pink-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-soft-brown" />
            <h2 className="text-xl font-serif text-soft-brown">My Loop Bag ({itemCount})</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-pink-50 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-20 h-20 bg-pink-50 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 text-pink-200" />
              </div>
              <p className="text-gray-400">Your bag is empty.</p>
              <button onClick={onClose} className="text-pink-400 font-bold underline">Start Shopping</button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <div className="w-24 h-32 bg-gray-100 rounded-2xl overflow-hidden shrink-0 shadow-sm">
                  <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-serif text-lg text-soft-brown leading-tight">{item.name}</h3>
                    <button onClick={() => onRemove(item.id)} className="text-gray-300 hover:text-red-400 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">{item.category}</p>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-3 bg-pink-50/50 rounded-full px-3 py-1">
                      <button onClick={() => onUpdateQuantity(item.id, -1)} className="p-1 hover:text-pink-500 transition-colors">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.id, 1)} className="p-1 hover:text-pink-500 transition-colors">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-bold text-soft-brown">₹{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-8 bg-pastel-cream space-y-6">
            <div className="space-y-2 border-b border-pink-100 pb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-bold text-soft-brown">₹{subtotal.toFixed(2)}</span>
              </div>
              {freeItemsCount > 0 && (
                <div className="flex justify-between text-sm text-pink-500">
                  <span className="flex items-center gap-1">Bundle Discount <Zap className="w-3 h-3" /></span>
                  <span className="font-bold">-₹{discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Shipping</span>
                <span className="text-pink-400 font-bold uppercase tracking-tighter text-xs">Calculated at checkout</span>
              </div>
            </div>
            
            <div className="flex justify-between items-end">
              <span className="font-serif text-2xl text-soft-brown">Total</span>
              <span className="font-serif text-3xl font-bold text-soft-brown">₹{(subtotal - (freeItemsCount > 0 ? discountAmount : 0)).toFixed(2)}</span>
            </div>

            <button className="w-full py-5 bg-[#5D4037] text-white rounded-full font-bold hover:bg-[#3E2723] transition-all shadow-xl">
              Proceed to Checkout
            </button>
            <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest">Secure & encrypted payment</p>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
