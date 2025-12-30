import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaGamepad, 
  FaFilm, 
  FaMusic, 
  FaShoppingBag, 
  FaHamburger, 
  FaBitcoin, 
  FaPlane, 
  FaLaptopCode, 
  FaArrowRight 
} from 'react-icons/fa';

const CATEGORY_DATA = [
  { 
    id: 1, 
    name: 'Gaming', 
    count: '150+ Cards', 
    desc: 'Xbox, PlayStation, Steam, Nintendo & more.', 
    icon: <FaGamepad />, 
    color: 'from-purple-600 to-blue-600',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: 2, 
    name: 'Streaming', 
    count: '45+ Services', 
    desc: 'Netflix, Disney+, Hulu, HBO Max.', 
    icon: <FaFilm />, 
    color: 'from-red-600 to-orange-600',
    image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: 3, 
    name: 'Music & Audio', 
    count: '30+ Apps', 
    desc: 'Spotify, Apple Music, Tidal, Soundcloud.', 
    icon: <FaMusic />, 
    color: 'from-green-500 to-emerald-700',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: 4, 
    name: 'Shopping', 
    count: '200+ Stores', 
    desc: 'Amazon, eBay, Walmart, Target.', 
    icon: <FaShoppingBag />, 
    color: 'from-yellow-500 to-amber-700',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: 5, 
    name: 'Food & Dining', 
    count: '85+ Restaurants', 
    desc: 'UberEats, DoorDash, Starbucks, Domino\'s.', 
    icon: <FaHamburger />, 
    color: 'from-orange-500 to-red-500',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: 6, 
    name: 'Crypto & Finance', 
    count: '20+ Wallets', 
    desc: 'Binance, Coinbase, Visa Prepaid.', 
    icon: <FaBitcoin />, 
    color: 'from-blue-500 to-indigo-600',
    image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: 7, 
    name: 'Travel', 
    count: '50+ Airlines', 
    desc: 'Airbnb, Uber, Delta, Hotels.com.', 
    icon: <FaPlane />, 
    color: 'from-sky-400 to-blue-600',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800&auto=format&fit=crop'
  },
  { 
    id: 8, 
    name: 'Software', 
    count: '60+ Tools', 
    desc: 'Adobe, Microsoft Office, Antivirus.', 
    icon: <FaLaptopCode />, 
    color: 'from-slate-600 to-slate-800',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop'
  },
];

const Categories = () => {
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-20">
      
      {/* --- Header Section --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Explore Categories
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          We have organized everything for you. Browse by category to find exactly what you need in seconds.
        </p>
      </div>

      {/* --- Grid Section --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {CATEGORY_DATA.map((cat) => (
            <Link 
              to="/cards" // Links to your Store page
              key={cat.id}
              className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer border border-slate-800 hover:border-purple-500/50 transition-all duration-500 shadow-2xl"
            >
              
              {/* 1. Background Image with Zoom */}
              <div className="absolute inset-0 w-full h-full">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                {/* Gradient Overlay (Darkens image for text) */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent opacity-90 group-hover:opacity-80 transition-opacity"></div>
              </div>

              {/* 2. Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end items-start z-10">
                
                {/* Floating Icon Bubble */}
                <div className={`absolute top-6 right-6 w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white text-xl shadow-lg transform group-hover:-rotate-12 transition-transform duration-300`}>
                  {cat.icon}
                </div>

                {/* Text Content */}
                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-purple-400 text-xs font-bold uppercase tracking-wider mb-2">
                    {cat.count}
                  </p>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-slate-400 text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    {cat.desc}
                  </p>
                </div>

                {/* Arrow Button (Appears on Hover) */}
                <div className="mt-4 flex items-center gap-2 text-white font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                   <span>Browse Now</span>
                   <FaArrowRight className="text-xs" />
                </div>

              </div>
            </Link>
          ))}

        </div>
      </div>

    </div>
  );
};

export default Categories;