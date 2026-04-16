import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import { ArrowLeft } from 'lucide-react';

export default function CategoryPage({ onAddToCart }) {
  const { categoryName } = useParams();
  
  // Decodes the URL (e.g., 'Air%20Conditioner' becomes 'Air Conditioner')
  const decodedCategory = decodeURIComponent(categoryName);
  const categoryProducts = products.filter(p => p.category === decodedCategory);

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-28 pb-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <Link to="/" className="flex items-center gap-2 text-slate-500 hover:text-lime-500 transition-colors font-bold uppercase italic text-xs">
            <ArrowLeft size={18} /> Back to Home
          </Link>
          <div className="md:text-right">
            <h1 className="text-3xl md:text-6xl font-black uppercase italic text-slate-900 leading-none">
              {decodedCategory}
            </h1>
            <p className="text-lime-600 font-bold uppercase text-[10px] tracking-widest mt-2">
              Official Walton Selection • {categoryProducts.length} Items
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-8">
          {categoryProducts.map(p => (
            <ProductCard key={p.id} {...p} onAddToCart={() => onAddToCart(p)} />
          ))}
        </div>
      </div>
    </div>
  );
}