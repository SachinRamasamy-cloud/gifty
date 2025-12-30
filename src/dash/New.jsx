import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaStar,
  FaShoppingCart,
  FaEye,
  FaHeart
} from 'react-icons/fa';
import { getAllcard } from '../server/common';

const FILTER_TABS = ['All', 'Gaming', 'Payment', 'Streaming', 'Food', 'Shopping'];

const New = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const res = await getAllcard();
        if (res.data) {
          setProducts(res.data);
        }
      } catch (err) {
        console.error("Failed to load data", err);
      } finally {
        setLoading(false);
      }
    }
    fetch();
  }, [])

  // Filter Logic
  const filteredProducts = activeFilter === 'All'
    ? products
    : products.filter(product => product.category === activeFilter);

  // Handle Navigation
  const handleCardClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <section className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* --- Header & Filters --- */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <h2 className="text-3xl font-bold text-white">Featured Cards</h2>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === tab
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/50'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* --- Loading State --- */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
          </div>
        ) : (
          /* --- Product Grid --- */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                onClick={() => handleCardClick(product._id)} // Click navigates to details
                className="group bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-900/10 transition-all duration-300 animate-fade-in-up cursor-pointer"
              >

                {/* Image Container */}
                <div className="relative h-56 w-full overflow-hidden bg-white/5">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain p-6 transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                  />

                  {/* Overlay Badge */}
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur px-2 py-1 rounded-md text-xs font-bold text-white border border-white/10">
                    {product.category}
                  </div>

                  {/* Hover Actions (Slide Up) */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center hover:bg-purple-500 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75 shadow-lg">
                      <FaShoppingCart />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-purple-500 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-100 shadow-lg border border-slate-700">
                      <FaEye />
                    </button>
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-white font-bold text-lg leading-tight group-hover:text-purple-400 transition-colors truncate pr-2">
                      {product.name}
                    </h3>
                    <button className="text-slate-500 hover:text-red-500 transition-colors">
                      <FaHeart />
                    </button>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4 text-xs text-yellow-500">
                    <FaStar />
                    <span className="text-slate-400 ml-1">{product.rating || '5.0'}</span>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-xs text-slate-500 uppercase font-semibold">Price</span>
                      {/* Displays "$10 - $50" or "Sold Out" correctly */}
                      <span className="text-purple-400 font-bold">
                        {product.priceDisplay || "View Options"}
                      </span>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-slate-800 text-white text-sm font-medium hover:bg-white hover:text-slate-900 transition-colors">
                      Buy Now
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Load More */}
        <div className="mt-16 flex justify-center">
          <button 
            onClick={() => navigate('/cards')} 
            className="px-8 py-3 rounded-full border border-slate-700 text-slate-300 font-medium hover:text-white hover:border-purple-500 transition-all hover:bg-slate-900"
          >
            View All Products
          </button>
        </div>

      </div>
    </section>
  );
};

export default New;