import React from 'react';
import { 
  FaSteam, 
  FaXbox, 
  FaAmazon, 
  FaArrowRight, 
  FaFire, 
  FaStar, 
  FaClock 
} from 'react-icons/fa';

// --- Sub-Component: Sale Card ---
const SaleCard = ({ icon, name, oldPrice, newPrice, discount, color, rotate, zIndex }) => (
  <div 
    className={`absolute w-64 md:w-72 aspect-[1.58/1] rounded-2xl p-5 flex flex-col justify-between shadow-2xl border border-white/10 backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:rotate-0 hover:z-50 cursor-pointer ${color} ${rotate} ${zIndex}`}
  >
    {/* Shine Effect */}
    <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />

    <div className="flex justify-between items-start z-10">
      <div className="text-white text-3xl bg-white/20 p-2 rounded-lg backdrop-blur-md">
        {icon}
      </div>
      <div className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded shadow-lg flex items-center gap-1">
        <FaFire /> -{discount}%
      </div>
    </div>

    <div className="z-10">
      <p className="text-white/80 font-medium text-sm tracking-wide mb-1">{name}</p>
      <div className="flex items-end gap-3">
        <h3 className="text-white text-3xl font-bold">${newPrice}</h3>
        <span className="text-white/50 text-sm line-through decoration-red-400 mb-1">${oldPrice}</span>
      </div>
    </div>
  </div>
);

// --- Main Hero Component ---
const Hero = () => {
  return (
    <section className="relative min-h-screen w-full bg-slate-950 overflow-hidden flex items-center pt-20">
      
      {/* Background Decor (Glows) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-pink-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* --- LEFT: Text Content --- */}
        <div className="space-y-8 text-center lg:text-left">
          
          {/* Sale Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-700 backdrop-blur-md animate-fade-in-up">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="text-slate-300 text-sm font-semibold">Flash Sale Ending in </span>
            <span className="text-white font-mono text-sm bg-slate-800 px-2 rounded flex items-center gap-1">
              <FaClock className="text-xs" /> 04:59:12
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Grab Premium <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
              Cards for Less.
            </span>
          </h1>

          <p className="text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Get instant access to thousands of gift cards. Save up to 20% on top gaming and entertainment brands today. No hidden fees.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-purple-50 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300 flex items-center justify-center gap-2 group">
              Shop The Sale 
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-transparent border border-slate-700 text-white rounded-full font-bold hover:border-white/50 transition-colors">
              View All Brands
            </button>
          </div>

          {/* Social Proof */}
          <div className="pt-6 flex items-center justify-center lg:justify-start gap-4 text-sm text-slate-500">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-950 flex items-center justify-center text-xs text-white">
                  <FaStar className="text-yellow-500 w-3 h-3" />
                </div>
              ))}
            </div>
            <p>Trusted by <span className="text-white font-semibold">10k+ Gamers</span></p>
          </div>
        </div>

        {/* --- RIGHT: Visuals (Cards on Sale) --- */}
        <div className="relative h-[400px] w-full flex items-center justify-center perspective-1000">
            
            {/* Decorative Circle behind cards */}
            <div className="absolute w-80 h-80 border border-white/5 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute w-60 h-60 border border-dashed border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />

            {/* Card 1: Xbox (Back) */}
            <SaleCard 
              icon={<FaXbox />} 
              name="Xbox Game Pass" 
              oldPrice="25.00" 
              newPrice="19.99" 
              discount="20"
              color="bg-gradient-to-br from-green-600 to-emerald-900"
              rotate="-rotate-12 translate-x-12 translate-y-4"
              zIndex="z-10"
            />

            {/* Card 2: Amazon (Back Right) */}
            <SaleCard 
              icon={<FaAmazon />} 
              name="Amazon Gift Card" 
              oldPrice="50.00" 
              newPrice="45.00" 
              discount="10"
              color="bg-gradient-to-br from-orange-500 to-amber-700"
              rotate="rotate-12 -translate-x-12 translate-y-4"
              zIndex="z-10"
            />

            {/* Card 3: Steam (Front & Center) */}
            <SaleCard 
              icon={<FaSteam />} 
              name="Steam Wallet" 
              oldPrice="100.00" 
              newPrice="85.00" 
              discount="15"
              color="bg-gradient-to-br from-blue-600 to-indigo-900"
              rotate="rotate-0 -translate-y-6 scale-110 shadow-purple-500/20"
              zIndex="z-20"
            />

            {/* Floating Elements */}
            <div className="absolute top-10 right-10 bg-slate-800/80 backdrop-blur px-4 py-2 rounded-lg border border-slate-700 shadow-xl animate-bounce duration-[3000ms] z-30">
               <span className="text-green-400 font-bold text-sm">Save $15.00</span>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;