import { ChevronLeft, ShoppingCart, Minus, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart } = useStore();
  
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 sticky top-0 bg-white z-40">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ChevronLeft size={24} className="text-gray-800" />
        </button>
        <h1 className="text-lg font-bold text-gray-800">My Cart</h1>
        <div className="relative p-2 -mr-2">
          <ShoppingCart size={24} className="text-gray-800" />
          {cartCount > 0 && (
            <span className="absolute top-1 right-0 bg-[#c41e1e] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </div>
      </header>

      <div className="flex-1 px-6 space-y-6 pb-40">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <ShoppingCart size={64} className="mb-4 opacity-20" />
            <p className="font-semibold text-lg">Your cart is empty</p>
            <button 
              onClick={() => navigate('/products')}
              className="mt-4 text-[#c41e1e] font-bold"
            >
              Shop Now
            </button>
          </div>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="flex gap-4">
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
              </div>
              <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-gray-800 text-sm">{item.name}</h4>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500">
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <p className="text-base font-bold text-gray-900 mt-0.5">${item.price}</p>
                  <p className="text-[10px] text-gray-400">
                    Size: {item.size || 'N/A'} | Color: {item.color || 'N/A'}
                  </p>
                </div>
                
                <div className="flex items-center justify-end gap-3 mt-1">
                  <button 
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 active:bg-gray-100"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 active:bg-gray-100"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-md px-6 py-6 bg-white border-t border-gray-100 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-500">Subtotal ({cartCount} items)</span>
            <span className="text-lg font-bold text-gray-900">${subtotal.toFixed(2)}</span>
          </div>
          <button 
            onClick={() => navigate('/address')}
            className="btn-primary shadow-lg shadow-red-200"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
