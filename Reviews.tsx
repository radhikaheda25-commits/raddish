
import React from 'react';
import { REVIEWS } from '../constants.tsx';
import { Star } from 'lucide-react';

const Reviews: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif text-soft-brown">Loved by Hair Everywhere</h2>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 fill-pink-400 text-pink-400" />)}
              </div>
              <span className="text-sm font-bold text-gray-500">Based on 2,450 reviews</span>
            </div>
          </div>
          <button className="text-pink-400 font-bold border-b-2 border-pink-100 hover:border-pink-400 transition-all py-1">
            Read All Reviews
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-pink-50/30 p-10 rounded-[40px] space-y-4 relative">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-pink-400 border border-pink-100">
                  {review.user[0]}
                </div>
                <div>
                  <p className="font-bold text-soft-brown">{review.user}</p>
                  <p className="text-xs text-gray-400">{review.date}</p>
                </div>
              </div>
              <div className="flex">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i <= review.rating ? 'fill-pink-400 text-pink-400' : 'text-gray-200'}`} 
                  />
                ))}
              </div>
              <p className="text-gray-600 italic leading-relaxed">"{review.comment}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
