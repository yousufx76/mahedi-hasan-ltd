import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomeBanners from './components/HomeBanners';
import TrustBar from './components/TrustBar';
import CartSidebar from './components/CartSidebar';
import ProductCard from './components/ProductCard';
import CategoryNav from './components/CategoryNav';
import CategoryPage from './components/CategoryPage';
import Footer from './components/Footer';
import { products } from './data/products';
import ScrollToTop from './components/ScrollToTop';
import ProductDetail from './components/ProductDetail';

function AppContent({ cart, setCart, isCartOpen, setIsCartOpen, addToCart, removeFromCart, calculateTotal, categories }) {
  const location = useLocation();
  
  // 1. New State for searching
  const [searchQuery, setSearchQuery] = useState('');

  // 2. Filter logic for search
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans antialiased text-slate-900 flex flex-col">
      {/* 3. Pass onSearch to Navbar */}
      <Navbar 
        cartCount={cart.length} 
        onCartClick={() => setIsCartOpen(true)} 
        onSearch={setSearchQuery} 
      />
      
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart} 
        onRemove={removeFromCart}
        total={calculateTotal()}
      />

      <div className="flex-grow page-transition" key={location.pathname}>
        <Routes>
          {/* HOME PAGE ROUTE */}
          <Route path="/" element={
            <main className="container mx-auto px-4 py-4">
              <CategoryNav />
              <HomeBanners />
              <TrustBar />

              <div className="space-y-20 mt-12 pb-20">
                {/* 4. SHOW SEARCH RESULTS IF TYPING */}
                {searchQuery !== '' ? (
                  <section>
                    <h2 className="text-2xl font-black uppercase italic mb-8 border-l-4 border-lime-400 pl-4">
                      Search Results for: <span className="text-lime-600">"{searchQuery}"</span>
                    </h2>
                    {filteredProducts.length > 0 ? (
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                        {filteredProducts.map(p => (
                          <ProductCard key={p.id} {...p} onAddToCart={() => addToCart(p)} />
                        ))}
                      </div>
                    ) : (
                      <div className="py-20 text-center bg-white rounded-[2rem] border-2 border-dashed border-slate-200">
                        <p className="font-bold text-slate-400 italic">No products found matching your search.</p>
                      </div>
                    )}
                  </section>
                ) : (
                  /* 5. SHOW NORMAL CATEGORIES IF NOT TYPING */
                  categories.map(cat => (
                    <section key={cat} className="group">
                      <div className="relative h-32 md:h-52 rounded-[2rem] overflow-hidden flex items-center justify-between px-6 md:px-12 mb-8 shadow-xl transition-transform duration-500 hover:scale-[1.005]">
                        <div 
                          className="absolute inset-0 z-0 transition-transform duration-1000 group-hover:scale-110"
                          style={{
                            background: `linear-gradient(90deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.6) 50%, rgba(15, 23, 42, 0) 100%), url('https://source.unsplash.com/1600x900?${cat.replace(/\s+/g, ',')}')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                          }}
                        />

                        <div className="relative z-10">
                          <h2 className="text-2xl md:text-5xl font-black uppercase italic text-white drop-shadow-lg tracking-tight">
                            {cat}
                          </h2>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="h-1 w-10 bg-lime-400 rounded-full"></span>
                            <p className="text-[10px] md:text-xs uppercase font-bold text-lime-400 tracking-[0.3em]">
                              Official Walton Collection
                            </p>
                          </div>
                        </div>

                        <Link 
                          to={`/category/${encodeURIComponent(cat)}`}
                          className="relative z-10 bg-lime-400 text-black px-5 py-2.5 md:px-8 md:py-4 rounded-2xl text-[10px] md:text-xs font-black uppercase italic hover:bg-white hover:scale-105 transition-all shadow-2xl active:scale-95"
                        >
                          See More
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                        {products
                          .filter(p => p.category === cat)
                          .slice(0, 4) 
                          .map(p => (
                            <ProductCard 
                              key={p.id} 
                              {...p} 
                              onAddToCart={() => addToCart(p)} 
                            />
                          ))}
                      </div>
                    </section>
                  ))
                )}
              </div>
            </main>
          } />

          <Route path="/category/:categoryName" element={
            <CategoryPage onAddToCart={addToCart} />
          } />

          <Route path="/product/:productId" element={
            <ProductDetail onAddToCart={addToCart} />
          } />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, idx) => idx !== index));
  };

  const calculateTotal = () => {
    return cart.reduce((acc, item) => {
      const price = typeof item.price === 'string' 
        ? parseInt(item.price.replace(/,/g, '')) 
        : item.price;
      return acc + price;
    }, 0);
  };

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <Router>
      <ScrollToTop />
      <AppContent 
        cart={cart}
        setCart={setCart}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        calculateTotal={calculateTotal}
        categories={categories}
      />
    </Router>
  );
}

export default App;