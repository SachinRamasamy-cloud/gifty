import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaTrash, 
  FaMinus, 
  FaPlus, 
  FaArrowLeft, 
  FaShoppingCart, 
  FaLock,
  FaGift
} from 'react-icons/fa';

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [subtotal, setSubtotal] = useState(0);
  const SERVICE_FEE = 2.50;

  // --- LOAD CART ---
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cartItems')) || [];
    setCartItems(savedCart);
  }, []);

  // --- CALCULATE TOTALS ---
  useEffect(() => {
    const newSubtotal = cartItems.reduce((acc, item) => acc + (Number(item.price) * item.quantity), 0);
    setSubtotal(newSubtotal);
    setTotal(newSubtotal > 0 ? newSubtotal + SERVICE_FEE : 0);
  }, [cartItems]);

  // --- HANDLERS ---
  const updateQuantity = (tempId, change) => {
    const updatedCart = cartItems.map(item => {
      if (item.tempId === tempId) {
        const newQty = Math.max(1, item.quantity + change); // Prevent going below 1
        return { ...item, quantity: newQty };
      }
      return item;
    });
    
    setCartItems(updatedCart);
    localStorage.setItem('cartItems', JSON.stringify(updatedCart));
    // Trigger storage event for Navbar updates
    window.dispatchEvent(new Event('storage'));
  };

  const removeItem = (tempId) => {
    const updatedCart = cartItems.filter(item => item.tempId !== tempId);
    setCartItems(updatedCart);
    localStorage.setItem('cartItems', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('storage'));
  };

  const handleCheckout = () => {
    // Pass the entire cart to the Order Page
    navigate('/checkout', { 
      state: { 
        isCartCheckout: true,
        cartItems: cartItems,
        totalPrice: total
      } 
    });
  };

  // --- EMPTY STATE ---
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 pt-24 pb-20 flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center mb-6">
          <FaShoppingCart className="text-4xl text-slate-600" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Your cart is empty</h2>
        <p className="text-slate-400 mb-8">Looks like you haven't added any gift cards yet.</p>
        <Link to="/cards">
          <button className="px-8 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-full font-bold transition-all shadow-lg shadow-purple-900/20">
            Start Shopping
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to="/cards" className="p-2 rounded-full hover:bg-slate-900 transition-colors">
            <FaArrowLeft className="text-slate-400 hover:text-white" />
          </Link>
          <h1 className="text-3xl font-bold text-white">Your Cart <span className="text-lg font-normal text-slate-500">({cartItems.length} items)</span></h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* --- LEFT: Cart Items List --- */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.tempId} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6 group hover:border-slate-700 transition-all">
                
                {/* Image */}
                <div className="w-24 h-24 bg-white/5 rounded-xl p-2 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                </div>

                {/* Details */}
                <div className="flex-1 text-center sm:text-left">
                  <span className="text-xs text-purple-400 font-bold uppercase tracking-wider">{item.category}</span>
                  <h3 className="text-xl font-bold text-white mb-1">{item.name}</h3>
                  <p className="text-slate-400 text-sm">Value: <span className="text-white font-mono">${item.price}</span></p>
                </div>

                {/* Controls */}
                <div className="flex flex-col items-center gap-3">
                  <div className="flex items-center bg-slate-950 rounded-lg border border-slate-800 p-1">
                    <button 
                      onClick={() => updateQuantity(item.tempId, -1)}
                      className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
                    >
                      <FaMinus size={10}/>
                    </button>
                    <span className="w-8 text-center font-bold text-white text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.tempId, 1)}
                      className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
                    >
                      <FaPlus size={10}/>
                    </button>
                  </div>
                  <button 
                    onClick={() => removeItem(item.tempId)}
                    className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <FaTrash size={10} /> Remove
                  </button>
                </div>

                {/* Item Total */}
                <div className="text-right min-w-[80px]">
                  <p className="text-xl font-bold text-white">${(item.price * item.quantity).toFixed(2)}</p>
                </div>

              </div>
            ))}
          </div>

          {/* --- RIGHT: Summary --- */}
          <div className="lg:col-span-1">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sticky top-24">
              <h3 className="text-white font-bold text-lg mb-6">Order Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Processing Fee</span>
                  <span>${SERVICE_FEE.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-green-400 text-sm">
                  <span>Discount</span>
                  <span>-$0.00</span>
                </div>
              </div>

              <div className="border-t border-slate-800 pt-4 mb-6">
                <div className="flex justify-between items-end">
                  <span className="text-slate-200 font-bold">Total</span>
                  <span className="text-3xl font-bold text-white">${total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full bg-white text-slate-900 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 hover:scale-[1.02] transition-all shadow-xl shadow-purple-900/20 flex items-center justify-center gap-2"
              >
                <FaLock size={14} /> Checkout Now
              </button>

              <div className="mt-6 bg-slate-950 rounded-xl p-4 border border-slate-800 flex gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-900/30 flex items-center justify-center text-purple-400 flex-shrink-0">
                  <FaGift />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Instant Delivery</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">Codes are emailed instantly after payment is confirmed.</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;