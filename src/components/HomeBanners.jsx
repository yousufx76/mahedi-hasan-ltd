export default function HomeBanners() {
  return (
    <div className="grid grid-cols-12 gap-4 mb-8">
      {/* Big Banner */}
      <div className="col-span-12 lg:col-span-9 bg-white rounded-2xl overflow-hidden shadow-sm h-[450px] relative group border border-slate-100">
        <img 
          src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=1200" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          alt="Main Promo" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center p-12">
          <div className="max-w-md">
            <h2 className="text-white text-5xl font-black italic uppercase tracking-tighter leading-[0.9] mb-6">
              Upgrade Your <br/> Home with <br/> <span className="text-lime-400">Smart Tech</span>
            </h2>
            <button className="bg-lime-400 text-black px-8 py-3 rounded-xl font-black uppercase italic hover:bg-white transition-all">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      {/* Side Banners */}
      <div className="col-span-12 lg:col-span-3 flex flex-col gap-4">
        <div className="flex-1 bg-slate-900 rounded-2xl p-8 text-white border border-slate-800">
          <p className="text-lime-400 font-black text-[10px] uppercase tracking-widest mb-2 italic">Flash Sale</p>
          <h3 className="text-xl font-black uppercase italic leading-tight">20% Off on <br/> Kitchenware</h3>
        </div>
        <div className="flex-1 bg-lime-400 rounded-2xl p-8 text-black shadow-lg shadow-lime-100">
          <p className="font-black text-[10px] uppercase tracking-widest mb-2 italic">New Arrival</p>
          <h3 className="text-xl font-black uppercase italic leading-tight">Latest 5G <br/> Smartphones</h3>
        </div>
      </div>
    </div>
  );
}