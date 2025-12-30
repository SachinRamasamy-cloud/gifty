import React, { useState, useEffect, useMemo } from 'react';
import {
  FaSearch,
  FaFilter,
  FaChevronLeft,
  FaChevronRight,
  FaStar,
  FaShoppingCart,
  FaHeart,
  FaLayerGroup
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { getAllcard } from '../server/common'; // Adjust path as needed

const ITEMS_PER_PAGE = 12;

const AllCards = () => {
  const navigate = useNavigate();
  
  // --- STATE ---
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(10000); 
  const [sortBy, setSortBy] = useState('popular');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const getMinPrice = (product) => {
    if (!product.priceDisplay || product.priceDisplay === "Sold Out") return 999999;
    // Regex to find the first number in the string
    const match = product.priceDisplay.match(/(\d+)/);
    return match ? Number(match[0]) : 999999;
  };

  // --- 1. FETCH DATA ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await getAllcard();
        if (res.data) {
          setProducts(res.data);
          
          // Auto-set max price slider based on data
          if (res.data.length > 0) {
             const prices = res.data.map(p => getMinPrice(p)).filter(p => p !== 999999);
             if (prices.length > 0) {
               const max = Math.max(...prices);
               setPriceRange(max + 100);
             }
          }
        }
      } catch (err) {
        console.error("Failed to load data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // --- 2. DYNAMIC CATEGORIES ---
  const categories = useMemo(() => {
    const unique = ['All', ...new Set(products.map(p => p.category))];
    return unique;
  }, [products]);

  // --- 3. FILTERING LOGIC ---
  const filteredProducts = products.filter(product => {
    // Search
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    // Category
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    // Price (Using helper function)
    const matchesPrice = getMinPrice(product) <= priceRange;

    return matchesSearch && matchesCategory && matchesPrice;
  }).sort((a, b) => {
    // Sort Logic
    if (sortBy === 'priceLow') return getMinPrice(a) - getMinPrice(b);
    if (sortBy === 'priceHigh') return getMinPrice(b) - getMinPrice(a);
    if (sortBy === 'stock') return b.stock - a.stock;
    // Default: Sort by rating
    return (Number(b.rating) || 0) - (Number(a.rating) || 0); 
  });

  // --- 4. PAGINATION LOGIC ---
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, priceRange, sortBy]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // --- NAVIGATION ---
  const handleCardClick = (id) => {
    navigate(`/card-detial/${id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pt-20 pb-20">

      {/* Header Banner */}
      <div className="bg-slate-900 border-b border-slate-800 py-12 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Browse Collection</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Discover the perfect digital gift. Instant delivery on all cards.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* --- SIDEBAR FILTERS --- */}
          <aside className={`lg:w-64 flex-shrink-0 ${isMobileFilterOpen ? 'fixed inset-0 z-50 bg-slate-950 p-6 overflow-y-auto' : 'hidden lg:block'}`}>
            <div className="sticky top-24 space-y-8">

              <div className="lg:hidden flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Filters</h3>
                <button onClick={() => setIsMobileFilterOpen(false)} className="text-slate-400">Close</button>
              </div>

              {/* Search */}
              <div>
                <h3 className="text-white font-bold mb-4">Search</h3>
                <div className="relative">
                  <FaSearch className="absolute left-3 top-3 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Find a card..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-sm focus:border-purple-500 outline-none"
                  />
                </div>
              </div>

              {/* Dynamic Categories */}
              <div>
                <h3 className="text-white font-bold mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedCategory === cat ? 'bg-purple-600 border-purple-600' : 'border-slate-700 bg-slate-900'}`}>
                        {selectedCategory === cat && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <input
                        type="radio"
                        name="category"
                        className="hidden"
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(cat)}
                      />
                      <span className={`text-sm ${selectedCategory === cat ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`}>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Slider */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-white font-bold">Max Price</h3>
                  <span className="text-purple-400 font-mono text-sm">${priceRange}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="50"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2">
                  <span>$0</span>
                  <span>Max</span>
                </div>
              </div>

            </div>
          </aside>

          {/* --- MAIN CONTENT GRID --- */}
          <div className="flex-1">

            {/* Top Bar Actions */}
            <div className="flex justify-between items-center mb-6">
              <button
                className="lg:hidden flex items-center gap-2 bg-slate-900 border border-slate-800 px-4 py-2 rounded-lg text-sm"
                onClick={() => setIsMobileFilterOpen(true)}
              >
                <FaFilter /> Filters
              </button>

              <p className="text-slate-400 text-sm hidden sm:block">
                Showing <span className="text-white font-bold">{filteredProducts.length}</span> results
              </p>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-slate-300 focus:outline-none focus:border-purple-500"
              >
                <option value="popular">Most Popular</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="stock">Availability</option>
              </select>
            </div>

            {/* Product Grid */}
            {currentProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentProducts.map((product) => {
                  const isOutOfStock = product.stock === 0;
                  
                  return (
                    <div 
                      key={product._id} 
                      onClick={() => handleCardClick(product._id)}
                      className={`group bg-slate-900 rounded-xl border border-slate-800 overflow-hidden hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 cursor-pointer ${isOutOfStock ? 'opacity-70 grayscale-[0.5]' : ''}`}
                    >
                      <div className="relative h-48 overflow-hidden bg-white/5"> 
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-110" 
                        />
                        
                        {/* --- STOCK BADGE --- */}
                        <div className="absolute top-2 right-2 z-10">
                           {isOutOfStock ? (
                             <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg uppercase tracking-wide">
                               Sold Out
                             </span>
                           ) : product.stock < 5 ? (
                             <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg uppercase tracking-wide">
                               Low Stock: {product.stock}
                             </span>
                           ) : null}
                        </div>

                        <div className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur px-2 py-1 rounded text-xs text-white font-bold">
                          {product.category}
                        </div>
                      </div>

                      <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-white font-bold truncate pr-2">{product.name}</h3>
                          {/* UPDATED: Display String (e.g. "$10 - $50") */}
                          <span className="text-purple-400 font-bold text-sm">
                            {product.priceDisplay || "Sold Out"}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                           <div className="flex items-center gap-1">
                              <FaStar className="text-yellow-500" />
                              <span>{product.rating || '4.5'}</span>
                           </div>
                           <div className="flex items-center gap-1">
                              <FaLayerGroup />
                              <span>Stock: {product.stock}</span>
                           </div>
                        </div>

                        <button 
                          disabled={isOutOfStock}
                          className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
                            isOutOfStock 
                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                            : 'bg-slate-800 text-slate-300 hover:bg-white hover:text-slate-900'
                          }`}
                        >
                          {isOutOfStock ? 'Unavailable' : 'View Details'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              // Empty State
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-slate-600 mb-4">
                  <FaSearch size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">No cards found</h3>
                <p className="text-slate-400">Try adjusting your filters.</p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setPriceRange(10000); }}
                  className="mt-6 px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-500 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* --- PAGINATION CONTROLS --- */}
            {filteredProducts.length > 0 && (
              <div className="mt-12 flex justify-center items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="w-10 h-10 rounded-lg border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <FaChevronLeft />
                </button>

                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handlePageChange(i + 1)}
                    className={`w-10 h-10 rounded-lg font-bold text-sm transition-all ${currentPage === i + 1
                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/50 scale-110'
                        : 'bg-transparent text-slate-400 hover:bg-slate-800'
                      }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 rounded-lg border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <FaChevronRight />
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default AllCards;