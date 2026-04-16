import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { 
  ArrowLeft, Star, Clock, ShieldCheck, ThumbsUp, Send, 
  CheckCircle2, Zap, Leaf, Award, MessageSquare, User, Filter
} from 'lucide-react';
import OrderFormModal from './OrderFormModal';

export default function ProductDetail() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState('');
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('features');

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(productId));
    if (foundProduct) {
      setProduct(foundProduct);
      setMainImage(foundProduct.image);
    }
    window.scrollTo(0, 0);
  }, [productId]);

  if (!product) return <div className="pt-32 text-center font-bold">Loading Product...</div>;

  // Mock Reviews Data
  const reviews = [
    { id: 1, user: "Ariful Islam", rating: 5, date: "2 days ago", comment: "The cooling efficiency is incredible. Best purchase for my new apartment." },
    { id: 2, user: "Sara Ahmed", rating: 4, date: "1 week ago", comment: "Build quality is solid. It looks very premium in my living room." }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      <OrderFormModal product={product} isOpen={isOrderModalOpen} onClose={() => setIsOrderModalOpen(false)} />

      {/* 1. TOP SECTION: BUYING ZONE */}
      <section className="container mx-auto px-4 md:px-12 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Visuals */}
          <div className="space-y-6">
            <div className="bg-slate-50 rounded-[3rem] p-12 aspect-square flex items-center justify-center border border-slate-100 shadow-inner group">
              <img src={mainImage} alt={product.name} className="h-full object-contain transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex gap-4">
               <div className="h-24 w-24 rounded-2xl border-2 border-lime-400 p-2 bg-white cursor-pointer">
                  <img src={product.image} className="h-full w-full object-contain" />
               </div>
               <div className="h-24 w-24 rounded-2xl border border-slate-200 p-2 bg-slate-50 opacity-50 cursor-not-allowed">
                  <div className="h-full w-full flex items-center justify-center text-[10px] font-bold text-slate-400">COMING SOON</div>
               </div>
            </div>
          </div>

          {/* Core Info */}
          <div className="flex flex-col h-full justify-center">
            <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">
              <Link to="/" className="hover:text-lime-500">Home</Link>
              <span>/</span>
              <span className="text-slate-900">{product.category}</span>
            </nav>

            <h1 className="text-5xl md:text-7xl font-black uppercase italic text-slate-950 leading-[0.9] mb-6">
              {product.name}
            </h1>

            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-2 bg-lime-50 px-3 py-1 rounded-full">
                <div className="flex text-lime-500">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <span className="text-xs font-black text-lime-700">4.9 / 5.0</span>
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">128 Sold this month</span>
            </div>

            <p className="text-slate-500 text-lg leading-relaxed mb-8 max-w-md">
              Experience the pinnacle of {product.category} technology. Designed for those who refuse to compromise on quality and aesthetics.
            </p>

            <div className="mb-10">
              <span className="text-xs font-black uppercase text-slate-400 block mb-2 tracking-widest">Premium Price</span>
              <div className="flex items-baseline gap-3">
                <span className="text-6xl font-black italic text-slate-950">৳{product.price}</span>
                <span className="text-xl font-bold text-slate-400 uppercase">BDT</span>
              </div>
            </div>

            <button 
              onClick={() => setIsOrderModalOpen(true)}
              className="w-full md:w-80 h-20 rounded-full bg-lime-400 text-black font-black uppercase italic tracking-widest hover:bg-black hover:text-white transition-all shadow-2xl shadow-lime-200 flex items-center justify-center gap-4 group"
            >
              Secure This Product <Send size={20} className="group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. THE STORY SECTION (Why Buy This?) */}
      <section className="bg-slate-950 py-24 text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-12">
          <div className="max-w-3xl mb-16">
            <h2 className="text-lime-400 font-black uppercase tracking-[0.3em] text-sm mb-4">The Masterpiece</h2>
            <h3 className="text-4xl md:text-6xl font-black italic uppercase leading-none">Built for a <br/> lifetime of comfort.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="h-12 w-12 bg-white/10 rounded-xl flex items-center justify-center text-lime-400">
                <Zap size={24} />
              </div>
              <h4 className="text-xl font-bold italic">Power Efficiency</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Save up to 65% on your electricity bills with our latest Inverter technology, certified by global energy boards.</p>
            </div>
            <div className="space-y-4">
              <div className="h-12 w-12 bg-white/10 rounded-xl flex items-center justify-center text-lime-400">
                <Leaf size={24} />
              </div>
              <h4 className="text-xl font-bold italic">Eco-Friendly</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Using R600a refrigerant, we ensure that your luxury doesn't come at the cost of the environment.</p>
            </div>
            <div className="space-y-4">
              <div className="h-12 w-12 bg-white/10 rounded-xl flex items-center justify-center text-lime-400">
                <Award size={24} />
              </div>
              <h4 className="text-xl font-bold italic">10yr Warranty</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Sleep peacefully knowing your investment is protected by the most trusted warranty in Bangladesh.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE TABS (Specs & Reviews) */}
      <section className="py-24 container mx-auto px-4 md:px-12">
        <div className="flex border-b border-slate-100 mb-12">
          <button 
            onClick={() => setActiveTab('features')}
            className={`pb-6 px-8 text-sm font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === 'features' ? 'border-lime-500 text-slate-900' : 'border-transparent text-slate-400'}`}
          >
            Technical Details
          </button>
          <button 
            onClick={() => setActiveTab('reviews')}
            className={`pb-6 px-8 text-sm font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === 'reviews' ? 'border-lime-500 text-slate-900' : 'border-transparent text-slate-400'}`}
          >
            Customer Reviews (12)
          </button>
        </div>

        {activeTab === 'features' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {Object.entries(product.specs || {}).map(([key, value]) => (
               <div key={key} className="flex justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                 <span className="font-bold text-slate-400 uppercase text-xs">{key}</span>
                 <span className="font-black text-slate-900 italic">{value}</span>
               </div>
             ))}
          </div>
        ) : (
          <div className="space-y-8 max-w-4xl">
            {reviews.map(rev => (
              <div key={rev.id} className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                      <User size={24} />
                    </div>
                    <div>
                      <h5 className="font-black text-slate-900">{rev.user}</h5>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">{rev.date}</span>
                    </div>
                  </div>
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed italic">"{rev.comment}"</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}