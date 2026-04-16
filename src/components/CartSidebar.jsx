import { X, Trash2, MessageCircle } from 'lucide-react';

export default function CartSidebar({ isOpen, onClose, cart, onRemove, total }) {
  return (
    <>
      {/* Background Overlay - Fades in */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`} 
        onClick={onClose} 
      />

      {/* Sidebar - Slides in smoothly */}
      <div className={`fixed top-0 right-0 h-full w-full md:w-[400px] bg-white shadow-2xl z-[100] p-8 flex flex-col transition-transform duration-500 ease-in-out transform ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black italic uppercase tracking-tighter">My Cart</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="text-center mt-20 opacity-40">
              <p className="text-sm font-black uppercase italic">Your cart is empty</p>
            </div>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="flex items-center gap-4 mb-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 group">
                <img src={item.image} className="w-16 h-16 object-contain bg-white rounded-lg p-1 group-hover:scale-110 transition-transform" alt={item.name} />
                <div className="flex-1">
                  <h4 className="font-bold text-[10px] uppercase italic line-clamp-1">{item.name}</h4>
                  <p className="text-lime-600 font-black">৳{item.price}</p>
                </div>
                <button onClick={() => onRemove(index)} className="text-slate-300 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t pt-6">
            <div className="flex justify-between mb-6">
              <span className="font-bold text-slate-400 uppercase text-[10px] tracking-widest">Total Amount</span>
              <span className="text-2xl font-black text-slate-900">৳{total.toLocaleString()}</span>
            </div>
            <a href={`https://wa.me/8801794078825?text=Order: ${cart.map(i => i.name).join(', ')}`} target="_blank" className="w-full bg-[#25D366] text-white py-4 rounded-2xl font-black uppercase italic flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-green-100 transition-all">
              <MessageCircle size={20} /> WhatsApp Order
            </a>
          </div>
        )}
      </div>
    </>
  );
}