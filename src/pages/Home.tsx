import { Search, ShoppingCart, Menu, Star, ArrowRight, TrendingUp, Zap } from 'lucide-react';
import { products, categories } from '../data';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom';

const Home = () => {
  const { cart } = useStore();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Desktop Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="text-2xl font-black text-[#c41e1e] tracking-tighter">ShopEase</Link>
          
          <div className="flex-1 max-w-lg mx-10">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input type="text" placeholder="Search premium fashion..." className="w-full bg-gray-100 border-none rounded-full py-3 pl-12 pr-4 focus:ring-2 focus:ring-[#c41e1e]/20" />
            </div>
          </div>

          <div className="flex items-center gap-8 font-bold text-sm text-gray-700">
            <Link to="/products" className="hover:text-[#c41e1e] transition-colors">Products</Link>
            <Link to="/wishlist" className="hover:text-[#c41e1e] transition-colors">Wishlist</Link>
            <Link to="/cart" className="relative p-2 group">
              <ShoppingCart size={24} className="group-hover:text-[#c41e1e] transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#c41e1e] text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full shadow-lg shadow-red-200">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="flex items-center justify-between px-6 py-4 md:hidden bg-white">
        <button className="p-2 -ml-2"><Menu size={24} className="text-gray-800" /></button>
        <h1 className="text-xl font-black text-[#c41e1e]">ShopEase</h1>
        <Link to="/cart" className="relative p-2 -mr-2">
          <ShoppingCart size={24} className="text-gray-800" />
          {cartCount > 0 && <span className="absolute top-1 right-0 bg-[#c41e1e] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{cartCount}</span>}
        </Link>
      </header>

      <div className="max-w-7xl mx-auto w-full px-6 py-8">
        {/* Main Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <div className="lg:col-span-2 relative h-64 md:h-[450px] rounded-[2.5rem] overflow-hidden group shadow-2xl">
            <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop&q=80" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="Banner" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex flex-col justify-center px-8 md:px-16 text-white">
              <div className="flex items-center gap-2 mb-4 bg-white/20 backdrop-blur-md w-fit px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                <Zap size={14} className="text-yellow-400 fill-yellow-400" />
                New Collection 2024
              </div>
              <h2 className="text-4xl md:text-7xl font-black leading-tight mb-6">Summer <br/>Essential.</h2>
              <button className="bg-white text-black px-10 py-4 rounded-full font-black text-lg w-fit flex items-center gap-3 hover:bg-[#c41e1e] hover:text-white transition-all transform hover:translate-x-2">
                Explore Now <ArrowRight size={20} />
              </button>
            </div>
          </div>
          <div className="relative h-64 md:h-[450px] rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-[#c41e1e] to-red-800 p-8 flex flex-col justify-end shadow-xl">
             <div className="absolute top-0 right-0 p-10 opacity-10">
                <TrendingUp size={200} />
             </div>
             <h3 className="text-white text-3xl font-black mb-4">Flat 50% OFF</h3>
             <p className="text-white/80 font-bold mb-8">Exclusive deal for first time users. Use code: WELCOME50</p>
             <Link to="/products" className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-center py-4 rounded-2xl font-black hover:bg-white/20 transition-all">
                Check Deals
             </Link>
          </div>
        </div>

        {/* Categories Section */}
        <section className="mb-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h3 className="text-3xl font-black text-gray-900">Top Categories</h3>
              <p className="text-gray-500 font-bold mt-1">Browse our handpicked selections</p>
            </div>
            <Link to="/products" className="group flex items-center gap-2 font-black text-[#c41e1e]">
              View All <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {categories.map((cat) => (
              <Link to="/products" key={cat.name} className="group">
                <div className="aspect-square rounded-full overflow-hidden mb-4 border-4 border-white shadow-lg group-hover:shadow-xl transition-all relative">
                   <img src={cat.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={cat.name} />
                   <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all"></div>
                </div>
                <h4 className="text-center font-black text-gray-800 group-hover:text-[#c41e1e] transition-colors uppercase tracking-wider text-xs">{cat.name}</h4>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="pb-12">
           <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-black text-gray-900">Trending Now</h3>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-white hover:shadow-md transition-all"><ArrowRight size={18} className="rotate-180" /></button>
              <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-white hover:shadow-md transition-all"><ArrowRight size={18} /></button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <Link to="/products" key={product.id} className="group bg-white rounded-[2rem] p-4 shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-50">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden relative mb-6">
                  <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={product.name} />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2.5 rounded-full shadow-lg">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                  </div>
                </div>
                <div className="px-2">
                  <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-1">{product.category}</p>
                  <h4 className="text-lg font-black text-gray-800 line-clamp-1 group-hover:text-[#c41e1e] transition-colors">{product.name}</h4>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-black text-gray-900">${product.price}</span>
                    <button className="bg-gray-900 text-white p-3 rounded-2xl hover:bg-[#c41e1e] transition-colors shadow-xl">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
