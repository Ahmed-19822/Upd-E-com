import { ChevronLeft, Search, SlidersHorizontal, Star, Heart } from 'lucide-react';
import { products } from '../data';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const ProductListing = () => {
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist, addToCart } = useStore();
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Shirts', 'T-Shirts', 'Jeans', 'Jackets'];

  const filteredProducts = activeTab === 'All' 
    ? products 
    : products.filter(p => p.category === activeTab || p.name.includes(activeTab));

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 sticky top-0 bg-white z-40">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ChevronLeft size={24} className="text-gray-800" />
        </button>
        <h1 className="text-lg font-bold text-gray-800">Men</h1>
        <div className="flex items-center gap-2 -mr-2">
          <button className="p-2">
            <Search size={22} className="text-gray-800" />
          </button>
          <button className="p-2">
            <SlidersHorizontal size={22} className="text-gray-800" />
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex gap-6 overflow-x-auto px-6 py-2 no-scrollbar border-b border-gray-50 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap pb-2 text-sm font-bold transition-colors relative ${
              activeTab === tab ? 'text-[#c41e1e]' : 'text-gray-400'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#c41e1e] rounded-full"></div>
            )}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 px-6 pb-10">
        {filteredProducts.map((product) => (
          <div key={product.id} className="flex flex-col gap-2 group">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100 relative">
              <img src={product.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt={product.name} />
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  toggleWishlist(product);
                }}
                className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm"
              >
                <Heart 
                  size={16} 
                  className={isInWishlist(product.id) ? 'text-[#c41e1e] fill-[#c41e1e]' : 'text-gray-400'} 
                />
              </button>
              <button 
                onClick={() => addToCart(product)}
                className="absolute bottom-3 left-3 right-3 bg-black/70 text-white text-[10px] font-bold py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Add To Cart
              </button>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-800">{product.name}</h4>
              <div className="flex items-center justify-between mt-1">
                <span className="text-base font-bold text-gray-900">${product.price}</span>
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-bold text-gray-400">{product.rating}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductListing;
