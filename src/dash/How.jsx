import React from 'react';
import { 
  FaSearch, 
  FaCreditCard, 
  FaEnvelopeOpenText 
} from 'react-icons/fa';

const StepCard = ({ number, icon, title, description }) => (
  <div className="relative flex flex-col items-center text-center group z-10">
    
    {/* Icon Bubble */}
    <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-3xl text-purple-400 mb-6 shadow-xl group-hover:scale-110 group-hover:border-purple-500/50 group-hover:shadow-purple-500/20 transition-all duration-300">
      {icon}
    </div>

    {/* Step Number Badge */}
    <div className="absolute top-0 right-1/4 translate-x-4 -translate-y-2 w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold flex items-center justify-center shadow-lg border border-slate-900">
      {number}
    </div>

    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed max-w-xs">{description}</p>
  </div>
);

const HowItWorks = () => {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-white mb-4">Get Your Card in Seconds</h2>
          <p className="text-slate-400 text-lg">Three simple steps. No account required.</p>
        </div>

        {/* Steps Container */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          
          {/* Connecting Line (Desktop Only) */}
          <div className="hidden md:block absolute top-10 left-[16%] right-[16%] h-0.5 border-t-2 border-dashed border-slate-800 z-0"></div>

          {/* Step 1 */}
          <StepCard 
            number="1"
            icon={<FaSearch />}
            title="Choose Card"
            description="Browse our collection of 500+ gift cards and select your desired amount."
          />

          {/* Step 2 */}
          <StepCard 
            number="2"
            icon={<FaCreditCard />}
            title="Secure Payment"
            description="Pay with Credit Card, PayPal, or Crypto. Your data is encrypted."
          />

          {/* Step 3 */}
          <StepCard 
            number="3"
            icon={<FaEnvelopeOpenText />}
            title="Instant Delivery"
            description="The digital code is sent to your email immediately. Ready to redeem."
          />

        </div>

      </div>
    </section>
  );
};

export default HowItWorks;