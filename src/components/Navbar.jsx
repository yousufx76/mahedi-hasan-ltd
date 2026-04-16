import { useState } from 'react';
import { ShoppingCart, Search, Menu, User, X, Zap, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar({ cartCount, onCartClick, onSearch }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all">
        {/* Main Row */}
        <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-3 shrink-0">
            {/* Toggle Menu */}
            <Menu 
              className="md:hidden cursor-pointer text-slate-600 hover:text-lime-500 transition-colors" 
              onClick={() => setIsMenuOpen(true)} 
            />
            <Link to="/" className="flex items-center gap-2">
              <img src="/logo.png" alt="Logo" className="h-8 md:h-10 w-auto" />
              <h1 className="text-lg md:text-xl font-black uppercase italic tracking-tighter hidden sm:block text-slate-900">
                Mahedi Hasan <span className="text-lime-500">Ltd</span>
              </h1>
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-lg mx-6 lg:mx-12">
            <div className="relative w-full group">
              <input 
                type="text" 
                placeholder="Search products..." 
                onChange={(e) => onSearch(e.target.value)}
                className="w-full bg-slate-100 border-2 border-transparent focus:border-lime-400 focus:bg-white rounded-2xl py-2.5 px-5 outline-none transition-all"
              />
              <Search className="absolute right-4 top-3 text-slate-400 group-focus-within:text-lime-500" size={18} />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4 shrink-0">
            <button className="p-2 md:p-2.5 rounded-xl hover:bg-slate-100 transition-colors text-slate-600">
              <User size={22} />
            </button>
            <div 
              onClick={onCartClick}
              className="relative p-2 md:p-2.5 bg-lime-400 text-black rounded-xl hover:scale-105 transition-all cursor-pointer shadow-lg shadow-lime-200"
            >
              <ShoppingCart size={22} strokeWidth={2.5} />
              <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold px-1.5 rounded-full border-2 border-white">
                {cartCount}
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Search Row */}
        <div className="md:hidden px-4 pb-4">
          <div className="relative w-full">
            <input 
              type="text" 
              placeholder="Search products..." 
              onChange={(e) => onSearch(e.target.value)}
              className="w-full bg-slate-100 border-2 border-transparent focus:border-lime-400 focus:bg-white rounded-xl py-2 px-4 text-sm outline-none transition-all"
            />
            <Search className="absolute right-3 top-2.5 text-slate-400" size={16} />
          </div>
        </div>
      </nav>

      {/* MOBILE SIDEBAR OVERLAY */}
      <div 
        className={`fixed inset-0 z-[100] bg-slate-950/60 backdrop-blur-md transition-opacity duration-500 ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setIsMenuOpen(false)}
      >
        <div 
          className={`fixed inset-y-0 left-0 w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside the menu
        >
          <div className="p-8 flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center gap-2">
                <img src="/logo.png" alt="Logo" className="h-8 w-auto" />
                <span className="text-sm font-black uppercase italic tracking-tighter">
                  Mahedi Hasan <span className="text-lime-500">Ltd</span>
                </span>
              </div>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={24} className="text-slate-400" />
              </button>
            </div>
            
            {/* Navigation Links */}
            <nav className="flex-grow space-y-1">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">Collections</p>
              {['Air Conditioner', 'Refrigerator', 'Television', 'Home Appliances'].map((item) => (
                <Link 
                  key={item}
                  to={`/category/${encodeURIComponent(item)}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex items-center justify-between py-4 border-b border-slate-50"
                >
                  <span className="text-xl font-bold text-slate-800 transition-all group-hover:text-lime-600 group-hover:pl-2">
                    {item}
                  </span>
                  <div className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-lime-400 group-hover:text-black transition-all">
                     <Zap size={14} />
                  </div>
                </Link>
              ))}
            </nav>

            {/* Premium Footer Card */}
            <div className="mt-auto p-6 bg-slate-900 rounded-[2rem] text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <ShieldCheck size={80} />
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-lime-400 mb-2">24/7 Official Support</p>
              <p className="text-lg font-black italic">+880 1794 078825</p>
              <button className="mt-4 w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-all">
                Store Locator
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}