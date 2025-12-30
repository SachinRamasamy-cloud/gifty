import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  FaStar, 
  FaShoppingCart, 
  FaBolt, 
  FaCheckCircle, 
  FaShieldAlt, 
  FaMinus, 
  FaPlus,
  FaChevronDown,
  FaChevronUp,
  FaGift,
  FaArrowLeft
} from 'react-icons/fa';
import { getCardById } from '../server/common'; 

const AccordionItem = ({ title, children, isOpen, toggle }) => (
  <div className="border-b border-slate-800">
    <button 
      onClick={toggle}
      className="w-full flex justify-between items-center py-4 text-left font-medium text-white hover:text-purple-400 transition-colors"
    >
      {title}
      {isOpen ? <FaChevronUp className="text-sm" /> : <FaChevronDown className="text-sm" />}
    </button>
    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-4 opacity-100' : 'max-h-0 opacity-0'}`}>
      <div className="text-slate-400 text-sm leading-relaxed">
        {children}
      </div>
    </div>
  </div>
);

const CardDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // --- STATE ---
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Selection State
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [availableOptions, setAvailableOptions] = useState([]); // Prices from DB
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState('redeem');
  const [isAdded, setIsAdded] = useState(false); // For visual feedback

  // --- FETCH DATA ---
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await getCardById(id);
        
        if (res.data) {
          setProduct(res.data);
          
          // Setup prices from Backend
          if (res.data.priceOptions && res.data.priceOptions.length > 0) {
            setAvailableOptions(res.data.priceOptions);
            setSelectedPrice(res.data.priceOptions[0]); // Select first valid price
          }
        }
      } catch (err) {
        console.error("Failed to fetch product", err);
      } finally {
        setLoading(false);
      }
    };
    
    if (id) fetchProduct();
  }, [id]);

  // --- HANDLERS ---
  const handleQuantity = (type) => {
    if (type === 'dec' && quantity > 1) setQuantity(quantity - 1);
    if (type === 'inc' && quantity < 10) setQuantity(quantity + 1);
  };

  const totalPrice = (selectedPrice * quantity).toFixed(2);

  // --- CART LOGIC ---
  const handleAddToCart = () => {
    if (!product || !selectedPrice) return;

    const cartItem = {
      id: product._id, // Use MongoDB _id
      tempId: Date.now(), // Unique ID for cart mapping
      name: product.name,
      image: product.image,
      price: selectedPrice,
      quantity: quantity,
      category: product.category
    };

    // Get existing cart from LocalStorage
    const existingCart = JSON.parse(localStorage.getItem('cartItems')) || [];
    
    // Add new item
    const updatedCart = [...existingCart, cartItem];
    localStorage.setItem('cartItems', JSON.stringify(updatedCart));

    // Show visual feedback
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
    
    // Optional: Trigger a custom event to update Navbar count instantly
    window.dispatchEvent(new Event('storage'));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <Link to="/cards" className="text-purple-400 hover:text-white">Back to Store</Link>
      </div>
    );
  }

  const isOutOfStock = product.stock === 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pt-24 pb-20">
      
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-sm text-slate-500 flex items-center gap-2">
        <Link to="/" className="hover:text-white cursor-pointer">Home</Link> / 
        <Link to="/cards" className="hover:text-white cursor-pointer mx-2">Store</Link> / 
        <span className="text-purple-400 font-medium ml-2">{product.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* --- LEFT COLUMN: Image & Visuals (5 cols) --- */}
          <div className="lg:col-span-5">
            <div className={`relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group`}>
              
              {/* Dynamic Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-black opacity-50"></div>
              
              {/* Main Image */}
              <img 
                src={product.image} 
                alt={product.name} 
                className="absolute inset-0 w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-700" 
              />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 flex flex-col justify-between p-8 z-10 pointer-events-none">
                <div className="flex justify-between items-start">
                  <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white border border-white/20">
                    {product.category || 'Global'}
                  </span>
                  
                  {/* Stock Badge */}
                  {isOutOfStock && (
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      SOLD OUT
                    </span>
                  )}
                </div>

                <div>
                  <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg leading-tight">{product.name}</h1>
                  <p className="text-white/60 font-mono tracking-widest text-sm">OFFICIAL CODE</p>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { icon: <FaBolt />, text: "Instant Delivery" },
                { icon: <FaShieldAlt />, text: "Secure Payment" },
                { icon: <FaCheckCircle />, text: "Official Retailer" },
              ].map((badge, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-2 p-4 bg-slate-900 rounded-xl border border-slate-800">
                  <div className="text-purple-400 text-xl">{badge.icon}</div>
                  <span className="text-xs font-bold text-slate-300">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* --- RIGHT COLUMN: Details & Purchase (7 cols) --- */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Header Info */}
            <div>
              <div className="flex items-center gap-2 text-yellow-500 mb-2">
                <FaStar />
                <span className="text-white font-bold text-lg">{product.rating || '4.5'}</span>
                <span className="text-slate-500 text-sm">(120 Reviews)</span>
              </div>
              <p className="text-slate-400 leading-relaxed text-lg">
                {product.desc || `Get instant access to ${product.name}. The perfect gift for your friends or yourself. Securely delivered to your email immediately after purchase.`}
              </p>
            </div>

            <hr className="border-slate-800" />

            {/* Price Selection */}
            <div>
              <div className="flex justify-between items-center mb-4">
                 <h3 className="text-white font-bold">Select Amount</h3>
                 {product.stock < 5 && !isOutOfStock && (
                   <span className="text-orange-400 text-xs font-bold">Only {product.stock} codes left!</span>
                 )}
              </div>
              
              {isOutOfStock ? (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-center">
                  This product is currently out of stock. Please check back later.
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-4">
                  {availableOptions.map((price) => (
                    <button
                      key={price}
                      onClick={() => setSelectedPrice(price)}
                      className={`py-3 rounded-xl font-bold text-sm transition-all border ${
                        selectedPrice === price
                          ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-900/50 scale-105'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white'
                      }`}
                    >
                      ${price}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quantity & Total */}
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-6">
              
              <div className="flex items-center gap-4">
                <span className="text-slate-400 font-medium">Quantity:</span>
                <div className="flex items-center bg-slate-950 rounded-lg border border-slate-800 p-1">
                  <button 
                    onClick={() => handleQuantity('dec')} 
                    disabled={isOutOfStock}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors disabled:opacity-50"
                  >
                    <FaMinus size={12}/>
                  </button>
                  <span className="w-8 text-center font-bold text-white">{quantity}</span>
                  <button 
                    onClick={() => handleQuantity('inc')} 
                    disabled={isOutOfStock}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors disabled:opacity-50"
                  >
                    <FaPlus size={12}/>
                  </button>
                </div>
              </div>

              <div className="text-right">
                <p className="text-slate-500 text-xs uppercase font-bold mb-1">Total Price</p>
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200">
                  ${totalPrice}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              {/* Pass state to Checkout page */}
              <Link 
                to="/checkout" 
                state={{ product, price: selectedPrice, quantity }} // Pass data via Router State
                className={`flex-1 ${isOutOfStock ? 'pointer-events-none' : ''}`}
              >
                <button 
                  disabled={isOutOfStock}
                  className="w-full bg-white text-slate-900 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 hover:scale-[1.02] transition-all shadow-xl shadow-purple-900/20 flex items-center justify-center gap-2 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed"
                >
                    <FaBolt /> Buy Now
                </button>
              </Link>
              
              <button 
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`flex-1 bg-transparent border border-slate-700 text-white py-4 rounded-xl font-bold text-lg hover:border-white hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${isAdded ? '!bg-green-500 !border-green-500 !text-white' : ''}`}
              >
                {isAdded ? (
                  <> <FaCheckCircle /> Added! </>
                ) : (
                  <> <FaShoppingCart /> Add to Cart </>
                )}
              </button>
            </div>

            {/* Information Accordions */}
            <div className="pt-8">
              <AccordionItem 
                title="How to Redeem" 
                isOpen={openAccordion === 'redeem'} 
                toggle={() => setOpenAccordion(openAccordion === 'redeem' ? '' : 'redeem')}
              >
                <ol className="list-decimal pl-4 space-y-2">
                  <li>Log in to your account for this platform.</li>
                  <li>Navigate to the "Redeem Code" section in settings or payment options.</li>
                  <li>Enter the unique code sent to your email.</li>
                  <li>The funds will be instantly added to your wallet.</li>
                </ol>
              </AccordionItem>
              
              <AccordionItem 
                title="Terms & Conditions" 
                isOpen={openAccordion === 'terms'} 
                toggle={() => setOpenAccordion(openAccordion === 'terms' ? '' : 'terms')}
              >
                <p>Valid only for accounts in the selected region. Not refundable once code is revealed. Use of this card is subject to the platform's user agreement.</p>
              </AccordionItem>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CardDetails;