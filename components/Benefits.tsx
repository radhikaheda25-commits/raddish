
import React from 'react';
import { Heart, Sparkles, ShieldCheck } from 'lucide-react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: <Heart className="w-8 h-8 text-pink-400" />,
      title: "Soft on Hair",
      description: "Our silk and satin loops are designed to glide through hair, reducing frizz and eliminating friction-related breakage."
    },
    {
      icon: <Sparkles className="w-8 h-8 text-pink-400" />,
      title: "Handmade with Love",
      description: "Every piece is carefully stitched by artisans who care about the details, ensuring durability and a premium feel."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-pink-400" />,
      title: "Premium Fabrics",
      description: "We source only the highest quality OEKO-TEX certified fabrics that look stunning and feel even better."
    }
  ];

  return (
    <section className="bg-pink-50/50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif text-soft-brown">Why Choose Luna Loops?</h2>
          <div className="w-24 h-1 bg-pink-200 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {benefits.map((b, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-xl transition-all group border border-pink-100/50">
              <div className="mb-6 p-4 bg-pink-50 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                {b.icon}
              </div>
              <h3 className="text-2xl font-serif mb-4 text-soft-brown">{b.title}</h3>
              <p className="text-gray-500 leading-relaxed font-light">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
