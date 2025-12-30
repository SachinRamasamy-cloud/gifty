import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { 
  FaCreditCard, FaGoogle, FaBitcoin, FaLock, FaShieldAlt, 
  FaArrowLeft, FaQrcode, FaExclamationTriangle
} from 'react-icons/fa';
import { SiVisa, SiMastercard, SiEthereum, SiTether } from "react-icons/si";
import { buyCardAPI } from '../server/common'; 

const PaymentTab = ({ active, icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex-1 py-4 flex flex-col items-center gap-2 rounded-xl border transition-all duration-300 ${
      active 
      ? 'bg-purple-600/10 border-purple-500 text-purple-400' 
      : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800 hover:border-slate-700'
    }`}
  >
    <div className="text-xl">{icon}</div>
    <span className="text-sm font-bold">{label}</span>
  </button>
);

const OrderPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [email, setEmail] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  // Redirect if accessed directly without state
  useEffect(() => {
    if (!state) {
        navigate('/cards');
    }
  }, [state, navigate]);

  if (!state) return null;

  // --- DETERMINE MODE (Cart vs Single) ---
  const { isCartCheckout, cartItems, totalPrice } = state; // Cart Mode data
  const { product, price, quantity } = state; // Single Buy data

  // Calculate totals based on mode
  const serviceFee = 2.50;
  const finalTotal = isCartCheckout ? (totalPrice + serviceFee) : ((price * quantity) + serviceFee);

  const handlePayment = async () => {
    if (!email) {
        setError("Please enter your email address.");
        return;
    }
    
    setIsProcessing(true);
    setError('');

    try {
      const purchaseResults = [];

      if (isCartCheckout) {
        // --- MODE A: CART CHECKOUT ---
        // Loop through every item in the cart
        for (const item of cartItems) {
            // Loop through quantity of that specific item
            for(let i=0; i<item.quantity; i++) {
                // Note: Cart saves ID as 'id', Single buy uses '_id'. Handle both.
                const cardId = item.id || item._id; 
                const res = await buyCardAPI(cardId, item.price);
                purchaseResults.push(res.data);
            }
        }
      } else {
        // --- MODE B: SINGLE BUY ---
        for(let i=0; i<quantity; i++) {
            const res = await buyCardAPI(product._id, price);
            purchaseResults.push(res.data);
        }
      }

      // --- CLEAR CART IF SUCCESSFUL ---
      if (isCartCheckout) {
        localStorage.removeItem('cartItems');
        window.dispatchEvent(new Event('storage'));
      }

      // --- PREPARE DATA FOR DELIVERY PAGE ---
      const codesList = purchaseResults.map(p => p.code).join(', ');
      
      // Determine what image/name to show on success page
      const displayItemName = isCartCheckout ? `Bundle: ${cartItems.length} Items` : product.name;
      const displayImage = isCartCheckout ? cartItems[0].image : product.image;

      navigate('/delivery', { 
        state: { 
            orderData: {
                id: `#ORD-${Date.now().toString().slice(-6)}`,
                date: new Date().toLocaleDateString(),
                item: displayItemName,
                image: displayImage,
                code: codesList, 
                pointsEarned: Math.floor(finalTotal * 10),
                email: email
            }
        } 
      });

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Transaction failed. Out of stock or network error.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pt-24 pb-20">
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        {/* --- FIXED NAVIGATION LINK --- */}
        {isCartCheckout ? (
            <Link to="/cart" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-4">
                <FaArrowLeft /> Back to Cart
            </Link>
        ) : (
            <Link to={`/product/${product._id}`} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-4">
                <FaArrowLeft /> Back to Product
            </Link>
        )}
        
        <h1 className="text-3xl font-bold text-white">Secure Checkout</h1>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* --- LEFT COLUMN: Payment Forms --- */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact & Payment Form (Same as before) */}
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
              <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <span className="bg-purple-600 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">1</span>
                Delivery Email
              </h3>
              <div className="relative">
                 <input 
                   type="email" 
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   placeholder="Enter your email address"
                   className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                 />
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <span className="bg-purple-600 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">2</span>
                Payment Method
              </h3>

              <div className="flex gap-4 mb-8">
                <PaymentTab active={paymentMethod === 'upi'} onClick={() => setPaymentMethod('upi')} icon={<FaGoogle />} label="UPI" />
                <PaymentTab active={paymentMethod === 'card'} onClick={() => setPaymentMethod('card')} icon={<FaCreditCard />} label="Card" />
                <PaymentTab active={paymentMethod === 'crypto'} onClick={() => setPaymentMethod('crypto')} icon={<FaBitcoin />} label="Crypto" />
              </div>

              {/* Payment UI Placeholders */}
              {paymentMethod === 'upi' && (
                <div className="bg-white/5 p-4 rounded-xl text-center">
                  <FaQrcode className="text-6xl mx-auto mb-2 text-white" />
                  <p className="text-sm text-slate-400">Scan to Pay via any UPI App</p>
                </div>
              )}
              {paymentMethod === 'card' && (
                <div className="space-y-4">
                   <input type="text" placeholder="Card Number" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-purple-500 outline-none" />
                   <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="MM/YY" className="bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none" />
                      <input type="text" placeholder="CVC" className="bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none" />
                   </div>
                </div>
              )}
              {paymentMethod === 'crypto' && (
                 <div className="text-center p-4 bg-slate-950 border border-slate-700 rounded-xl">
                    <p className="text-sm text-slate-400">Send USDT (TRC20) to:</p>
                    <p className="font-mono text-purple-400 mt-1 select-all cursor-pointer">T9yXKq...UserWalletAddress</p>
                 </div>
              )}
            </div>
          </div>

          {/* --- RIGHT COLUMN: Order Summary --- */}
          <div className="lg:col-span-1">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sticky top-24">
              <h3 className="text-white font-bold text-lg mb-6">Order Summary</h3>
              
              {/* --- DYNAMIC PRODUCT DISPLAY --- */}
              {isCartCheckout ? (
                <div className="mb-6 space-y-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                    {cartItems.map((item, idx) => (
                        <div key={item.tempId || idx} className="flex gap-4 items-center">
                            <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-contain bg-white/5 p-1" />
                            <div>
                                <h4 className="text-white font-bold text-xs">{item.name}</h4>
                                <p className="text-slate-400 text-xs">Qty: {item.quantity} x ${item.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
              ) : (
                <div className="flex gap-4 mb-6">
                    <img src={product.image} alt={product.name} className="w-16 h-16 rounded-lg object-contain bg-white/5 p-2" />
                    <div>
                        <h4 className="text-white font-bold text-sm">{product.name}</h4>
                        <p className="text-slate-400 text-xs">Qty: {quantity}</p>
                        <p className="text-purple-400 font-bold text-sm mt-1">${price} / each</p>
                    </div>
                </div>
              )}

              <hr className="border-slate-800 mb-4" />

              <div className="space-y-2 mb-6 text-sm">
                <div className="flex justify-between text-slate-400">
                  <span>Service Fee</span>
                  <span>${serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white font-bold text-lg pt-2 border-t border-slate-800 mt-2">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg flex items-center gap-2">
                   <FaExclamationTriangle /> {error}
                </div>
              )}

              <button 
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-900/20 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <FaLock size={14} /> Pay ${finalTotal.toFixed(2)}
                  </>
                )}
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                 <FaShieldAlt className="text-green-500" />
                 <span>256-bit SSL Secure Payment</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OrderPage;