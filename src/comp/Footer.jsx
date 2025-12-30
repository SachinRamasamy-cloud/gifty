import React from 'react';
import { 
  FaGift, 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaDiscord, 
  FaCcVisa, 
  FaCcMastercard, 
  FaCcPaypal, 
  FaBitcoin, 
  FaArrowRight 
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[128px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- TOP SECTION: Newsletter --- */}
        <div className="bg-gradient-to-r from-purple-900/20 to-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2">Unlock 10% Off Your First Order</h3>
            <p className="text-slate-400">Join our newsletter and get the latest deals delivered to your inbox.</p>
          </div>
          
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-slate-950 border border-slate-700 text-white px-6 py-3 rounded-full focus:outline-none focus:border-purple-500 w-full md:w-80 placeholder-slate-600 transition-colors"
            />
            <button className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-purple-50 transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>

        {/* --- MIDDLE SECTION: Links Grid --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-16">
          
          {/* Column 1: Brand */}
          <div className="col-span-2 md:col-span-1 space-y-4">
             <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center">
                  <FaGift className="text-white text-sm" />
                </div>
                <span className="text-xl font-bold text-white">GiftLy</span>
             </div>
             <p className="text-slate-400 text-sm leading-relaxed">
               The safest marketplace for digital gift cards. Instant delivery, secure payments, and 24/7 support.
             </p>
             <div className="flex gap-4 pt-2">
               {[FaFacebookF, FaTwitter, FaInstagram, FaDiscord].map((Icon, i) => (
                 <a key={i} href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-purple-600 hover:text-white transition-all duration-300">
                   <Icon size={14} />
                 </a>
               ))}
             </div>
          </div>

          {/* Column 2: Shop */}
          <div>
            <h4 className="text-white font-bold mb-6">Shop</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              {['Gaming Cards', 'Streaming & Music', 'Fashion & Retail', 'Crypto Vouchers', 'New Arrivals'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-purple-400 transition-colors flex items-center gap-1 group">
                    <FaArrowRight className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-xs" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              {['Help Center', 'Track Order', 'Return Policy', 'How it Works', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              {['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Affiliate Program'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-purple-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* --- BOTTOM SECTION: Copyright & Payments --- */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm text-center md:text-left">
            © 2024 GiftLy Inc. All rights reserved.
          </p>
          
          <div className="flex gap-4 text-slate-500 text-2xl">
            <FaCcVisa className="hover:text-white transition-colors" />
            <FaCcMastercard className="hover:text-white transition-colors" />
            <FaCcPaypal className="hover:text-white transition-colors" />
            <FaBitcoin className="hover:text-white transition-colors" />
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;