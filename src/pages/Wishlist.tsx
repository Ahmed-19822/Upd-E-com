import { ChevronLeft, ShoppingCart, Heart, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';

const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlist, toggleWishlist, addToCart, cart } = useStore();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleMoveAllToCart = () => {
    wishlist.forEach(item => addToCart(item));
    // Ideally clear wishlist but the UI usually just copies
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 sticky top-0 bg-white z-40">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ChevronLeft size={24} className="text-gray-800" />
        </button>
        <h1 className="text-lg font-bold text-gray-800">My Wishlist</h1>
        <button onClick={() => navigate('/cart')} className="relative p-2 -mr-2">
          <ShoppingCart size={24} className="text-gray-800" />
          {cartCount > 0 && (
            <span className="absolute top-1 right-0 bg-[#c41e1e] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      <div className="flex-1 px-6 space-y-6 pb-24">
        {wishlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Heart size={64} className="mb-4 opacity-20" />
            <p className="font-semibold text-lg">Your wishlist is empty</p>
            <button 
              onClick={() => navigate('/products')}
              className="mt-4 text-[#c41e1e] font-bold"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          wishlist.map((item) => (
            <div key={item.id} className="flex gap-4">
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-gray-800">{item.name}</h4>
                  <button onClick={() => toggleWishlist(item)} className="text-[#c41e1e]">
                    <Heart size={20} className="fill-[#c41e1e]" />
                  </button>
                </div>
                <p className="text-lg font-bold text-gray-900 mt-0.5">${item.price}</p>
                <p className="text-xs text-gray-400 mt-1">
                  Size: {item.size || 'N/A'} | Color: {item.color || 'N/A'}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {wishlist.length > 0 && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-md px-6 pb-6 pt-2 bg-white border-t border-gray-50">
          <button 
            onClick={handleMoveAllToCart}
            className="w-full border-2 border-[#c41e1e] text-[#c41e1e] py-3 rounded-xl font-bold hover:bg-red-50 transition-colors"
          >
            Move All To Cart
          </button>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
