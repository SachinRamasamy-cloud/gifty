import React, { useEffect, useState } from 'react';
import {
  FaUser,
  FaWallet,
  FaHistory,
  FaGift,
  FaCog,
  FaSignOutAlt,
  FaCamera,
  FaCopy,
  FaEye,
  FaEyeSlash,
  FaCheck
} from 'react-icons/fa';
import { profile } from '../server/common';


const MY_CODES = [
  { id: 1, name: 'Steam Wallet $50', code: 'STEAM-8829-MM22-K992', date: 'Dec 28, 2025', image: 'https://images.unsplash.com/photo-1614149484421-b397c8a5bbd7?q=80&w=200', status: 'Active' },
  { id: 2, name: 'Spotify Premium 1M', code: 'SPOT-9921-JJ21-L001', date: 'Dec 15, 2025', image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=200', status: 'Redeemed' },
];

const ORDER_HISTORY = [
  { id: '#ORD-9921', item: 'Steam Wallet', amount: '$52.50', date: 'Dec 28, 2025', status: 'Completed' },
  { id: '#ORD-8812', item: 'Xbox Game Pass', amount: '$15.00', date: 'Nov 12, 2025', status: 'Completed' },
  { id: '#ORD-7721', item: 'Wallet Top-up', amount: '+$100.00', date: 'Oct 05, 2025', status: 'Success' },
];

const SidebarItem = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl transition-all duration-300 ${active
        ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/50'
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
  >
    <div className="text-xl">{icon}</div>
    <span className="font-medium text-sm">{label}</span>
  </button>
);

const CodeItem = ({ item }) => {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!revealed) return;
    navigator.clipboard.writeText(item.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-center gap-6">
      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />

      <div className="flex-1 text-center md:text-left">
        <h4 className="text-white font-bold">{item.name}</h4>
        <p className="text-xs text-slate-500">Purchased: {item.date}</p>
      </div>

      {/* Code Section */}
      <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-lg border border-slate-800 w-full md:w-auto justify-between md:justify-start">
        <div className={`font-mono text-sm tracking-widest px-2 ${revealed ? 'text-white' : 'text-slate-500 blur-[2px]'}`}>
          {revealed ? item.code : '••••-••••-••••-••••'}
        </div>
        <div className="flex">
          <button onClick={() => setRevealed(!revealed)} className="p-2 text-slate-400 hover:text-white">
            {revealed ? <FaEyeSlash /> : <FaEye />}
          </button>
          <button onClick={handleCopy} disabled={!revealed} className="p-2 text-purple-400 hover:text-purple-300 disabled:opacity-50">
            {copied ? <FaCheck className="text-green-500" /> : <FaCopy />}
          </button>
        </div>
      </div>

      <div className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'Active' ? 'bg-green-500/10 text-green-400' : 'bg-slate-700 text-slate-400'}`}>
        {item.status}
      </div>
    </div>
  );
};

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('codes'); // codes, history, settings
  const [USER, setuser] = useState(null)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await profile()
        setuser(res.data)
        console.log(res.data)
      } catch (err) {
        alert("There is a err", err)
      }
    }
    fetch()
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* --- LEFT SIDEBAR --- */}
          <div className="lg:col-span-1 space-y-6">

            {/* User Info Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-r from-purple-600 to-pink-600 opacity-20"></div>
              <div className="relative z-10">
                <div className="relative inline-block">
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNbkECXtEG_6-RV7CSNgNoYUGZE-JCliYm9g&s" alt="Profile" className="w-24 h-24 rounded-full border-4 border-slate-900 mx-auto mb-4 object-cover" />
                  <button className="absolute bottom-0 right-0 bg-slate-800 p-2 rounded-full border border-slate-700 hover:bg-white hover:text-slate-900 transition-colors">
                    <FaCamera size={12} />
                  </button>
                </div>
                <h2 className="text-xl font-bold text-white">{USER?.name}</h2>
                <p className="text-sm text-slate-500 mb-4">{USER?.email}</p>
                <div className="bg-slate-950 rounded-lg p-3 inline-flex items-center gap-2 border border-slate-800">
                  <span className="text-yellow-500 font-bold">{USER?.xp} XP</span>
                  <span className="text-xs text-slate-500">Gold Member</span>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
              <SidebarItem
                icon={<FaGift />}
                label="My Inventory"
                active={activeTab === 'codes'}
                onClick={() => setActiveTab('codes')}
              />
              <SidebarItem
                icon={<FaHistory />}
                label="Order History"
                active={activeTab === 'history'}
                onClick={() => setActiveTab('history')}
              />
              <SidebarItem
                icon={<FaWallet />}
                label="Wallet & Billing"
                active={activeTab === 'wallet'}
                onClick={() => setActiveTab('wallet')}
              />
              <SidebarItem
                icon={<FaCog />}
                label="Settings"
                active={activeTab === 'settings'}
                onClick={() => setActiveTab('settings')}
              />
              <hr className="border-slate-800 my-2" />
              <button className="w-full flex items-center gap-4 px-6 py-4 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors">
                <FaSignOutAlt className="text-xl" />
                <span className="font-medium text-sm">Log Out</span>
              </button>
            </div>
          </div>

          {/* --- RIGHT CONTENT AREA --- */}
          <div className="lg:col-span-3">

            {/* Tab: My Inventory (Default) */}
            {activeTab === 'codes' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-2xl font-bold text-white">My Gift Cards</h3>
                  <button className="text-sm text-purple-400 hover:text-white">Refresh List</button>
                </div>

                {MY_CODES.map((code) => (
                  <CodeItem key={code.id} item={code} />
                ))}

                {/* Empty State visual aid if needed */}
                <div className="bg-slate-900/50 border border-dashed border-slate-800 rounded-xl p-8 text-center text-slate-500 hover:border-purple-500/50 transition-colors cursor-pointer">
                  <p>Bought a new card? It will appear here instantly.</p>
                </div>
              </div>
            )}

            {/* Tab: Order History */}
            {activeTab === 'history' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden animate-fade-in">
                <div className="p-6 border-b border-slate-800">
                  <h3 className="text-xl font-bold text-white">Transaction History</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-950 text-slate-400 uppercase font-medium">
                      <tr>
                        <th className="px-6 py-4">Order ID</th>
                        <th className="px-6 py-4">Item</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Amount</th>
                        <th className="px-6 py-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {ORDER_HISTORY.map((order) => (
                        <tr key={order.id} className="hover:bg-slate-800/50 transition-colors">
                          <td className="px-6 py-4 font-mono text-slate-400">{order.id}</td>
                          <td className="px-6 py-4 font-bold text-white">{order.item}</td>
                          <td className="px-6 py-4 text-slate-400">{order.date}</td>
                          <td className={`px-6 py-4 font-bold ${order.amount.includes('+') ? 'text-green-400' : 'text-white'}`}>{order.amount}</td>
                          <td className="px-6 py-4">
                            <span className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs font-bold">
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tab: Wallet */}
            {activeTab === 'wallet' && (
              <div className="space-y-8 animate-fade-in">
                {/* Visual Card */}
                <div className="bg-gradient-to-br from-purple-600 to-indigo-900 rounded-2xl p-8 relative overflow-hidden shadow-2xl max-w-md">
                  <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                  <div className="relative z-10 text-white">
                    <div className="flex justify-between items-start mb-8">
                      <FaWallet className="text-4xl opacity-80" />
                      <span className="font-mono opacity-80 tracking-widest">GIFTLY WALLET</span>
                    </div>
                    <p className="text-sm opacity-80 mb-1">Available Balance</p>
                    <h2 className="text-5xl font-bold mb-8">${USER.balance.toFixed(2)}</h2>
                    <div className="flex justify-between items-end">
                      <span className="font-mono tracking-widest">**** 8829</span>
                      <span className="text-xs bg-white/20 px-2 py-1 rounded">PREMIUM</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Add Funds</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[10, 20, 50, 100].map(amt => (
                      <button key={amt} className="bg-slate-900 border border-slate-800 py-4 rounded-xl text-white font-bold hover:bg-white hover:text-slate-900 transition-colors">
                        + ${amt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Settings */}
            {activeTab === 'settings' && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 animate-fade-in">
                <h3 className="text-xl font-bold text-white mb-6">Account Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">Display Name</label>
                    <input type="text" defaultValue={USER.name} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-purple-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">Email Address</label>
                    <input type="email" defaultValue={USER.email} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-purple-500 outline-none" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-slate-400 text-sm mb-2">Password</label>
                    <button className="text-purple-400 text-sm font-bold hover:text-white">Change Password</button>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-slate-800 flex justify-end">
                  <button className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-purple-50 transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;