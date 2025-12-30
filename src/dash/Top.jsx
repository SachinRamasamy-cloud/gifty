import React, { useRef } from 'react';
import { 
  FaFire, 
  FaPlus, 
  FaChevronRight, 
  FaChevronLeft 
} from 'react-icons/fa';

// --- PLACEHOLDER IMAGES ---
// INSTRUCTION: Replace these URLs with your actual local image imports.
// e.g., import ps5Image from '../assets/images/ps5-banner.jpg';
const PLACEHOLDERS = {
  ps: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=600&auto=format&fit=crop', // PlayStation controller aesthetic
  steam: 'https://images.unsplash.com/photo-1614149484421-b397c8a5bbd7?q=80&w=600&auto=format&fit=crop', // Dark gaming setup
  spotify: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=600&auto=format&fit=crop', // Music abstract
  xbox: 'https://images.unsplash.com/photo-1621259182902-fdb1c1039342?q=80&w=600&auto=format&fit=crop', // Xbox controller
  apple: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=600&auto=format&fit=crop', // Apple aesthetic
  google: 'https://images.unsplash.com/photo-1608231387042-66c1773072a5?q=80&w=600&auto=format&fit=crop', // Abstract colorful
};


const DEALS = [
  // Replaced 'icon' and 'color' with 'image'
  { id: 1, name: 'PlayStation Store', brand: 'Sony', price: 50, salePrice: 35, discount: 30, image: PLACEHOLDERS.ps },
  { id: 2, name: 'Steam Wallet', brand: 'Valve', price: 100, salePrice: 85, discount: 15, image: PLACEHOLDERS.steam },
  { id: 3, name: 'Spotify Premium', brand: 'Spotify', price: 30, salePrice: 20, discount: 33, image: PLACEHOLDERS.spotify },
  { id: 4, name: 'Xbox Game Pass', brand: 'Microsoft', price: 60, salePrice: 45, discount: 25, image: PLACEHOLDERS.xbox },
  { id: 5, name: 'Apple Gift Card', brand: 'Apple', price: 50, salePrice: 48, discount: 4, image: PLACEHOLDERS.apple },
  { id: 6, name: 'Google Play', brand: 'Google', price: 25, salePrice: 20, discount: 20, image: PLACEHOLDERS.google },
];

const Top = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const scrollAmount = 320; // Width of card + gap
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-16 bg-slate-950 relative border-t border-slate-900">
      
      {/* Background Glow */}
      <div className="absolute left-0 top-20 w-64 h-64 bg-purple-900/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header Section --- */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
               <div className="bg-red-500/20 p-2 rounded-lg">
                 <FaFire className="text-red-500 animate-pulse" />
               </div>
               <span className="text-red-400 font-bold uppercase tracking-widest text-xs">Limited Time Offers</span>
            </div>
            <h2 className="text-3xl font-bold text-white">Trending Discounts</h2>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-2">
            <button 
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-slate-700 bg-slate-900 text-slate-400 hover:text-white hover:border-purple-500 hover:bg-slate-800 transition-all flex items-center justify-center"
            >
              <FaChevronLeft />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-slate-700 bg-slate-900 text-slate-400 hover:text-white hover:border-purple-500 hover:bg-slate-800 transition-all flex items-center justify-center"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>

        {/* --- Slider Container --- */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-10 snap-x snap-mandatory scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {DEALS.map((deal) => (
            <div 
              key={deal.id}
              // Increased min-width slightly for better image aspect ratio
              className="min-w-[280px] md:min-w-[340px] snap-center group relative bg-slate-900 rounded-2xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-900/20 overflow-hidden"
            >
              {/* --- IMPROVED CARD IMAGE AREA --- */}
              {/* Increased height to h-48 */}
              <div className="h-48 w-full relative p-6 flex flex-col justify-between overflow-hidden">
                
                {/* 1. The Image Background with Hover Zoom */}
                <img 
                  src={deal.image} 
                  alt={`${deal.name} cover`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                 
                 {/* 2. The Gradient Overlay (Crucial for text readability) */}
                 {/* Goes from solid slate-900 at bottom to transparent at top */}
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-90"></div>

                {/* 3. Content on top of image (z-10) */}
                <div className="flex justify-end items-start z-10 relative">
                   {/* Frosted glass discount pill */}
                   <div className="bg-white/10 backdrop-blur-md text-white text-sm font-bold px-4 py-1.5 rounded-full border border-white/20 shadow-lg">
                     -{deal.discount}%
                   </div>
                </div>

                <div className="z-10 relative">
                  {/* Added drop-shadow for extra pop against image */}
                  <p className="text-white/90 text-xs font-bold uppercase tracking-wider drop-shadow-md">{deal.brand}</p>
                </div>
              </div>

              {/* Card Content Area */}
              <div className="p-5 relative z-20 bg-slate-900">
                <h3 className="text-white text-xl font-bold mb-1 group-hover:text-purple-400 transition-colors truncate">{deal.name}</h3>
                
                <div className="flex items-end gap-2 mb-6">
                   <span className="text-slate-500 text-sm line-through">${deal.price.toFixed(2)}</span>
                   <span className="text-white text-2xl font-bold">${deal.salePrice.toFixed(2)}</span>
                </div>

                <button className="w-full py-3 rounded-xl bg-slate-800 text-white font-bold border border-slate-700 hover:bg-white hover:text-slate-900 hover:border-white transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-md hover:shadow-purple-500/20">
                  <FaPlus className="text-xs group-hover/btn:rotate-90 transition-transform" /> 
                  Add to Cart
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
      `}</style>
    </section>
  );
};

export default Top;