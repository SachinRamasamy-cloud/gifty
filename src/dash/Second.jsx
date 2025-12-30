import React from 'react';
import { 
  FaGamepad, 
  FaTshirt, 
  FaHamburger, 
  FaFilm, 
  FaArrowRight, 
  FaBitcoin,
  FaGlobe
} from 'react-icons/fa';

// --- Placeholder Images (Replace with local assets) ---
const IMAGES = {
  gaming: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop', // Gaming setup
  fashion: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop', // Shopping
  food: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1000&auto=format&fit=crop', // Burger/Neon
  streaming: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=1000&auto=format&fit=crop', // Netflix/TV
  crypto: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=1000&auto=format&fit=crop', // Crypto/Abstract
};

const CategoryTile = ({ title, count, icon, image, sizeClass }) => (
  <div className={`group relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 ${sizeClass}`}>
    
    {/* Background Image with Zoom Effect */}
    <div className="absolute inset-0 w-full h-full">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
      />
      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
    </div>

    {/* Content */}
    <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex flex-col justify-end h-full">
      
      {/* Icon Wrapper */}
      <div className="mb-auto opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
         <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
            {icon}
         </div>
      </div>

      <div>
        <p className="text-purple-400 font-medium text-sm mb-2 tracking-wider uppercase opacity-80">{count} Products</p>
        <div className="flex justify-between items-end">
          <h3 className="text-3xl font-bold text-white leading-none">{title}</h3>
          
          {/* Arrow Button */}
          <div className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center transform translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
            <FaArrowRight />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const CategoryGrid = () => {
  return (
    <section className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 md:text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-4">Explore Categories</h2>
          <p className="text-slate-400 text-lg">
            Find the perfect gift for everyone. From hardcore gamers to fashionistas, we have got you covered.
          </p>
        </div>

        {/* --- BENTO GRID LAYOUT --- */}
        {/* Mobile: 1 col, Tablet: 2 cols, Desktop: 4 cols */}
        {/* Auto-rows define the height of the standard block */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 auto-rows-[250px] gap-4">
          
          {/* 1. Gaming (Largest - Main Focus) */}
          <CategoryTile 
            title="Gaming" 
            count="120+" 
            icon={<FaGamepad className="text-xl" />}
            image={IMAGES.gaming}
            sizeClass="md:col-span-2 md:row-span-2" // 2x2 Square
          />

          {/* 2. Streaming (Wide) */}
          <CategoryTile 
            title="Streaming" 
            count="45+" 
            icon={<FaFilm className="text-xl" />}
            image={IMAGES.streaming}
            sizeClass="md:col-span-2 lg:col-span-2" // Wide rectangle
          />

          {/* 3. Food & Dining (Standard) */}
          <CategoryTile 
            title="Food & Dining" 
            count="80+" 
            icon={<FaHamburger className="text-xl" />}
            image={IMAGES.food}
            sizeClass="md:col-span-1" // 1x1 Square
          />

          {/* 4. Fashion (Tall on desktop, or standard) */}
          <CategoryTile 
            title="Fashion" 
            count="60+" 
            icon={<FaTshirt className="text-xl" />}
            image={IMAGES.fashion}
            sizeClass="md:col-span-1" // 1x1 Square
          />

          {/* 5. Crypto & Finance (Wide bottom) */}
          <CategoryTile 
            title="Crypto Cards" 
            count="15+" 
            icon={<FaBitcoin className="text-xl" />}
            image={IMAGES.crypto}
            sizeClass="md:col-span-2 lg:col-span-4" // Full width on large screens
          />

        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <button className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-slate-700 text-slate-300 hover:text-white hover:border-purple-500 hover:bg-slate-900 transition-all duration-300 group">
             <FaGlobe /> Browse All Categories
             <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default CategoryGrid;