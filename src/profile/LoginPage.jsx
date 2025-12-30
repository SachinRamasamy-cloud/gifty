import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaGift,
  FaGoogle,
  FaApple,
  FaEnvelope,
  FaLock,
  FaUser,
  FaArrowRight,
  FaStar
} from 'react-icons/fa';
import { login, register } from '../server/common';

const LoginPage = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [form, setform] = useState({ name: "", email: "", password: "" })


  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isLoginView) {
        const loginData = {
          email: form.email,
          password: form.password
        };

        const res = await login(loginData);
        localStorage.setItem("token",res.data.token)
        console.log(res.data.token)
        alert("Login Successful!");
        navigate('/');
      }
      else {
        await register(form);
        alert("Registered Successfully! Please log in.");
        setIsLoginView(true);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex overflow-hidden relative">

      {/* --- BACKGROUND GLOW (Mobile/Tablet visible) --- */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none lg:hidden"></div>

      {/* --- LEFT SIDE: Visual & Branding (Hidden on mobile) --- */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center z-0 transition-transform duration-[10s] hover:scale-105"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop')" }} // Cyberpunk city vibes
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-purple-900/30 z-10"></div>

        {/* Content on top of image */}
        <div className="relative z-20 p-12 flex flex-col justify-between h-full max-h-[800px]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 group mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:rotate-12 transition-transform duration-300">
                <FaGift className="text-white text-xl" />
              </div>
              <span className="text-3xl font-bold text-white">
                GiftLy
              </span>
            </Link>
            <h1 className="text-5xl font-bold text-white leading-tight mb-4">
              The Future of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Digital Gifting.</span>
            </h1>
            <p className="text-slate-300 text-lg max-w-md">
              Join thousands of users sending instant happiness worldwide. Secure, fast, and personal.
            </p>
          </div>

          {/* Floating Testimonial Card */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl max-w-md shadow-[0_8px_32px_rgba(0,0,0,0.2)] animate-fade-in-up">
            <div className="flex gap-1 text-yellow-500 mb-3">
              {[...Array(5)].map((_, i) => <FaStar key={i} size={14} />)}
            </div>
            <p className="text-white text-sm italic mb-4">"Seriously the easiest way to send gifts to my gaming squad. The instant delivery is a game-changer."</p>
            <div className="flex items-center gap-3">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" className="w-10 h-10 rounded-full border-2 border-purple-500" />
              <div>
                <h4 className="text-white font-bold text-sm">Alex Chen</h4>
                <p className="text-slate-400 text-xs">Verified User</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- RIGHT SIDE: The Form --- */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 relative">
        {/* Subtle desktop glow behind form */}
        <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-900/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="w-full max-w-[450px] relative z-10">

          {/* Mobile Logo (only visible on small screens) */}
          <div className="lg:hidden flex justify-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center">
                <FaGift className="text-white text-lg" />
              </div>
              <span className="text-2xl font-bold text-white">GiftLy</span>
            </Link>
          </div>

          <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-8 sm:p-10 rounded-3xl shadow-2xl relative overflow-hidden">

            {/* Top Decorative Line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"></div>

            <h2 className="text-3xl font-bold text-white mb-2 text-center">
              {isLoginView ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-slate-400 text-center mb-8">
              {isLoginView ? 'Enter your details to sign in.' : 'Get started with your free account.'}
            </p>

            {/* Toggle Switch */}
            <div className="bg-slate-950 p-1 rounded-full flex mb-8 border border-slate-800 relative">
              {/* Sliding Background Pill */}
              <div className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-gradient-to-r from-purple-600 to-pink-600 rounded-full transition-all duration-300 ease-out ${isLoginView ? 'left-1' : 'left-[calc(50%+2px)]'}`}></div>

              <button
                onClick={() => setIsLoginView(true)}
                className={`flex-1 text-sm font-bold py-3 rounded-full relative z-10 transition-colors ${isLoginView ? 'text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Sign In
              </button>
              <button
                onClick={() => setIsLoginView(false)}
                className={`flex-1 text-sm font-bold py-3 rounded-full relative z-10 transition-colors ${!isLoginView ? 'text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Register
              </button>
            </div>


            {/* --- FORM FIELDS --- */}
            <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in">

              {!isLoginView && (
                // Name Field (Register only)
                <div className="relative group">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-purple-400 transition-colors" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setform({ ...form, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full bg-slate-950/50 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                    required={!isLoginView}
                  />
                </div>
              )}

              {/* Email Field */}
              <div className="relative group">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-purple-400 transition-colors" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setform({ ...form, email: e.target.value })}
                  placeholder="Email Address"
                  className="w-full bg-slate-950/50 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                  required
                />
              </div>

              {/* Password Field */}
              <div className="relative group">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-purple-400 transition-colors" />
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setform({ ...form, password: e.target.value })}
                  placeholder="Password"
                  className="w-full bg-slate-950/50 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                  required
                />
              </div>

              {/* Forgot Password link (Login only) */}
              {isLoginView && (
                <div className="flex justify-end">
                  <button type="button" className="text-sm text-purple-400 hover:text-purple-300 font-medium">
                    Forgot Password?
                  </button>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-900/20 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    {isLoginView ? 'Sign In' : 'Create Account'} <FaArrowRight />
                  </>
                )}
              </button>

            </form>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="h-px bg-slate-800 flex-1"></div>
              <span className="text-slate-500 text-sm">OR CONTINUE WITH</span>
              <div className="h-px bg-slate-800 flex-1"></div>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 bg-slate-950 border border-slate-700 hover:border-white py-3 rounded-xl text-white transition-colors font-medium">
                <FaGoogle className="text-red-500" /> Google
              </button>
              <button className="flex items-center justify-center gap-2 bg-slate-950 border border-slate-700 hover:border-white py-3 rounded-xl text-white transition-colors font-medium">
                <FaApple className="text-white" /> Apple
              </button>
            </div>

          </div>
          {/* Back to Home link for mobile */}
          <div className="text-center mt-6 lg:hidden">
            <Link to="/" className="text-slate-400 hover:text-white text-sm">
              ← Back to Homepage
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
};

export default LoginPage;