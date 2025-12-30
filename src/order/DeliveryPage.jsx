import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  FaCheck, 
  FaCopy, 
  FaEye, 
  FaEyeSlash, 
  FaGift, 
  FaPrint, 
  FaHome
} from 'react-icons/fa';

const DeliveryPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  
  const [isRevealed, setIsRevealed] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // --- 1. SECURITY REDIRECT ---
  // If someone tries to type /delivery in the browser without buying, send them home.
  useEffect(() => {
    if (!state || !state.orderData) {
      navigate('/');
    }
  }, [state, navigate]);

  if (!state || !state.orderData) return null;

  const { orderData } = state;

  // --- HANDLERS ---
  const handleCopy = () => {
    if (!isRevealed) return;
    navigator.clipboard.writeText(orderData.code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pt-24 pb-20 relative overflow-hidden">
      
      {/* Background Decor (Success Glow) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- 1. SUCCESS HEADER --- */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 text-green-400 mb-6 ring-8 ring-green-500/5 animate-bounce-slow">
            <FaCheck className="text-3xl" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Order Successful!</h1>
          <p className="text-slate-400">
            Thank you for your purchase. We have sent a confirmation email to <span className="text-white font-medium">{orderData.email}</span>.
          </p>
        </div>

        {/* --- 2. THE DIGITAL TICKET (Main Card) --- */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl relative">
          
          {/* Top Half: Product Info */}
          <div className="p-8 border-b border-dashed border-slate-700 relative">
            {/* Perforation Circles */}
            <div className="absolute -left-3 bottom-[-12px] w-6 h-6 bg-slate-950 rounded-full"></div>
            <div className="absolute -right-3 bottom-[-12px] w-6 h-6 bg-slate-950 rounded-full"></div>

            <div className="flex items-center gap-6">
              <img 
                src={orderData.image} 
                alt="Product" 
                className="w-24 h-24 rounded-xl object-contain bg-white/5 p-2 shadow-lg border border-slate-700" 
              />
              <div>
                <span className="bg-purple-600/20 text-purple-400 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider mb-2 inline-block">
                  Ready to Redeem
                </span>
                <h2 className="text-2xl font-bold text-white mb-1">{orderData.item}</h2>
                <p className="text-slate-500 text-sm">Order ID: {orderData.id}</p>
              </div>
            </div>
          </div>

          {/* Bottom Half: The Code */}
          <div className="p-8 bg-slate-900/50">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 block">
              Your Redemption Code
            </label>
            
            <div className="relative">
              {/* The Code Box */}
              <div className={`w-full h-16 rounded-xl border-2 flex items-center justify-center font-mono text-xl md:text-2xl tracking-widest transition-all duration-300 ${
                isRevealed 
                ? 'bg-slate-950 border-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.2)]' 
                : 'bg-slate-800 border-slate-700 text-slate-500 blur-sm select-none cursor-pointer'
              }`}
                onClick={() => !isRevealed && setIsRevealed(true)}
              >
                {isRevealed ? orderData.code : 'CLICK TO REVEAL CODE'}
              </div>

              {/* Action Buttons (Absolute Positioned) */}
              <div className="absolute top-1/2 -translate-y-1/2 right-2 flex gap-2">
                 
                 {/* Reveal Toggle */}
                 <button 
                   onClick={() => setIsRevealed(!isRevealed)}
                   className="p-2 text-slate-400 hover:text-white transition-colors"
                   title="Toggle Visibility"
                 >
                   {isRevealed ? <FaEyeSlash /> : <FaEye />}
                 </button>

                 {/* Copy Button */}
                 {isRevealed && (
                   <button 
                     onClick={handleCopy}
                     className="p-2 bg-slate-800 text-purple-400 rounded-lg hover:bg-purple-600 hover:text-white transition-all shadow-lg font-bold text-sm flex items-center gap-2"
                   >
                     {isCopied ? 'COPIED!' : <FaCopy />}
                   </button>
                 )}
              </div>
            </div>

            <p className="text-xs text-slate-500 mt-4 text-center">
              *This code is unique to your account. Do not share it with anyone.
            </p>
          </div>
        </div>

        {/* --- 3. REWARD POINTS (Gamification) --- */}
        <div className="mt-8 bg-gradient-to-r from-yellow-600/10 to-orange-600/10 border border-yellow-600/20 rounded-xl p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-slate-900 shadow-lg shadow-orange-500/20">
               <FaGift className="text-xl animate-pulse" />
             </div>
             <div>
               <h3 className="text-white font-bold text-lg">You Earned Rewards!</h3>
               <p className="text-yellow-500/80 text-sm">Use these points for your next discount.</p>
             </div>
          </div>
          <div className="text-right">
             <span className="block text-3xl font-bold text-white">+{orderData.pointsEarned}</span>
             <span className="text-xs text-slate-400 uppercase tracking-wider">XP Points</span>
          </div>
        </div>

        {/* --- 4. ACTION BUTTONS --- */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/" className="w-full sm:w-auto">
            <button className="w-full px-8 py-3 bg-white text-slate-900 rounded-full font-bold hover:bg-purple-50 transition-colors flex items-center justify-center gap-2">
              <FaHome /> Return Home
            </button>
          </Link>
          
          <button 
            onClick={() => window.print()}
            className="w-full sm:w-auto px-8 py-3 bg-transparent border border-slate-700 text-slate-300 rounded-full font-bold hover:text-white hover:border-white transition-colors flex items-center justify-center gap-2"
          >
            <FaPrint /> Print Receipt
          </button>
        </div>

      </div>
    </div>
  );
};

export default DeliveryPage;