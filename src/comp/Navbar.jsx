import React, { useState, useEffect } from 'react';
import { 
  FaGift, 
  FaSearch, 
  FaShoppingCart, 
  FaBars, 
  FaTimes, 
  FaUser 
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { profile } from '../server/common'; // Import your API call

const NAV_ITEMS = [
  { name: 'Store', path: '/cards' },
  { name: 'Categories', path: '/categories' },
  { name: 'Business', path: '#' }, 
  { name: 'Support', path: '#' }, 
];

const Navbar = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // --- AUTH STATE ---
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // --- CHECK LOGIN STATUS ---
  useEffect(() => {
    const token = localStorage.getItem("token");
    
    if (token) {
      setIsLoggedIn(true);
      // Optional: Fetch user details to show name/avatar
      fetchUserProfile(); 
    }
  }, []);

  const fetchUserProfile = async () => {
    try {
      const res = await profile();
      if(res.data) {
        setUser(res.data); // Assuming res.data has { name: "Alex", ... }
      }
    } catch (err) {
      console.log("Token invalid or expired", err);
      // Optional: Logout if token is bad
      // localStorage.removeItem("token");
      // setIsLoggedIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-slate-900/80 border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* --- LEFT: Logo --- */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:rotate-12 transition-transform duration-300">
              <FaGift className="text-white text-lg" />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              GiftLy
            </span>
          </Link>

          {/* --- MIDDLE: Desktop Navigation --- */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group py-2"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* --- RIGHT: Search & Actions --- */}
          <div className="hidden md:flex items-center gap-6">
            
            {/* Search Bar */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-slate-500 group-focus-within:text-purple-400 transition-colors" />
              </div>
              <input 
                type="text" 
                placeholder="Search cards..." 
                className="bg-slate-800/50 text-white text-sm rounded-full pl-10 pr-4 py-2 border border-slate-700 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none w-48 transition-all placeholder-slate-500"
              />
            </div>

            {/* Cart Icon */}
            <Link to="/cart" className="relative text-slate-300 hover:text-white transition-colors">
              <FaShoppingCart className="text-xl" />
              {/* Optional Badge */}
              {/* <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">2</span> */}
            </Link>

            {/* --- AUTH BUTTONS --- */}
            {isLoggedIn ? (
              // Logged In State
              <Link to="/profile">
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-800 border border-slate-700 text-white text-sm font-bold hover:bg-slate-700 transition-colors">
                  <FaUser className="text-xs text-purple-400" />
                  <span>{user ? user.name : "Profile"}</span>
                </button>
              </Link>
            ) : (
              // Logged Out State
              <Link to="/login">
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-900 text-sm font-bold hover:bg-purple-50 transition-colors">
                  <FaUser className="text-xs" />
                  <span>Login</span>
                </button>
              </Link>
            )}

          </div>

          {/* --- MOBILE: Toggle Button --- */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="text-slate-300 hover:text-white relative">
               <FaShoppingCart className="text-xl" />
            </Link>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-300 hover:text-white p-2"
            >
              {isMobileMenuOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE MENU OVERLAY --- */}
      <div className={`md:hidden absolute w-full bg-slate-900 border-b border-white/10 transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-100 visible top-20' : 'opacity-0 invisible -top-40'}`}>
        <div className="px-4 pt-4 pb-6 space-y-4">
           {/* Mobile Search */}
           <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-slate-800 text-white rounded-lg pl-10 pr-4 py-2.5 border border-slate-700 focus:border-purple-500 outline-none"
              />
            </div>

            {/* Mobile Links */}
            <div className="flex flex-col space-y-2">
              {NAV_ITEMS.map((item) => (
                <Link 
                  key={item.name} 
                  to={item.path} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-slate-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-lg font-medium transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Mobile Auth */}
            <div className="pt-4 border-t border-slate-800">
               {isLoggedIn ? (
                 <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)}>
                   <button className="w-full flex justify-center items-center gap-2 px-5 py-3 rounded-lg bg-slate-800 text-white font-bold hover:bg-slate-700 transition-colors border border-slate-700">
                    <FaUser /> My Profile
                   </button>
                 </Link>
               ) : (
                 <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                   <button className="w-full flex justify-center items-center gap-2 px-5 py-3 rounded-lg bg-white text-slate-900 font-bold hover:bg-purple-50 transition-colors">
                    <FaUser /> Login / Sign Up
                   </button>
                 </Link>
               )}
            </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;