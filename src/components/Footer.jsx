import { Mail, Phone, MapPin, Info, ShieldCheck, RefreshCcw, Truck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-20 pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Top Trust Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 border-b border-slate-800 pb-8">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tighter text-slate-400">
            <Truck size={16} className="text-lime-400" /> Nationwide Delivery
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tighter text-slate-400">
            <RefreshCcw size={16} className="text-lime-400" /> Easy Return Policy
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tighter text-slate-400">
            <ShieldCheck size={16} className="text-lime-400" /> 100% Authentic
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tighter text-slate-400">
            <Info size={16} className="text-lime-400" /> Official Warranty
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-6">
              MAHEDI <span className="text-lime-400">HASAN</span> LTD.
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Authorized Walton Dealer providing premium electronics and home appliances across Bangladesh.
            </p>
          </div>
          
          <div>
            <h4 className="font-black uppercase italic text-sm mb-6 border-b border-slate-800 pb-2">Support</h4>
            <ul className="space-y-3 text-slate-400 text-xs font-bold uppercase italic">
              <li className="hover:text-lime-400 cursor-pointer">Store Locator</li>
              <li className="hover:text-lime-400 cursor-pointer">Warranty Policy</li>
              <li className="hover:text-lime-400 cursor-pointer">Return Policy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase italic text-sm mb-6 border-b border-slate-800 pb-2">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-400 text-xs font-bold italic">
                <Phone size={16} className="text-lime-400" /> +880 1794 078825
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-xs font-bold italic">
                <Mail size={16} className="text-lime-400" /> info@mahedihasan.com
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-xs font-bold italic">
                <MapPin size={16} className="text-lime-400" /> Savar, Dhaka, Bangladesh
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-[10px] font-black uppercase italic text-slate-500 tracking-widest">
          © 2026 Mahedi Hasan Ltd. Developed by Xanin Kaizo.
        </div>
      </div>
    </footer>
  );
}