import { Link } from 'react-router-dom';

export default function ProductCard({ id, name, price, image, onAddToCart }) {
  return (
    <div className="bg-white rounded-[2rem] p-4 shadow-sm hover:shadow-2xl transition-all duration-500 group relative flex flex-col h-full border border-slate-50">
      
      {/* 1. This Link wraps the image and text area */}
      <Link to={`/product/${id}`} className="flex-grow cursor-pointer">
        <div className="h-48 md:h-56 flex items-center justify-center mb-6 bg-slate-50 rounded-[1.5rem] overflow-hidden p-6 group-hover:bg-lime-50 transition-colors">
          <img 
            src={image} 
            alt={name} 
            className="h-full object-contain transition-transform duration-700 group-hover:scale-110" 
          />
        </div>
        
        <div className="px-2">
          <h3 className="font-bold text-slate-800 text-sm mb-1 truncate group-hover:text-lime-600 transition-colors">
            {name}
          </h3>
          <div className="flex items-baseline gap-1">
            <p className="text-xl font-black italic text-slate-950">{price}</p>
            <span className="text-[10px] font-bold text-slate-400 uppercase">BDT</span>
          </div>
        </div>
      </Link>
      
      {/* 2. Add to Cart Button - keep it outside the Link or use e.stopPropagation */}
      <div className="mt-4 px-2 pb-2">
        <button 
          onClick={(e) => {
            e.preventDefault(); // Prevents navigating to the detail page
            e.stopPropagation(); // Stops the click from bubbling up to the Link
            onAddToCart();
          }}
          className="w-full py-3 bg-slate-900 text-white text-[10px] font-black uppercase italic rounded-xl hover:bg-lime-400 hover:text-black transition-all transform active:scale-95"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}