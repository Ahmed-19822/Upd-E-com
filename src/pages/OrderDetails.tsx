import { ChevronLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { products } from '../data';

const OrderDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Mocking order data based on ID
  const isDelivered = id === '123455';
  const orderDate = isDelivered ? '15 May 2024' : '20 May 2024';
  const status = isDelivered ? 'Delivered' : 'Pending';
  
  const orderItems = products.slice(0, isDelivered ? 2 : 3);
  const subtotal = orderItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 sticky top-0 bg-white z-40 border-b border-gray-50">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ChevronLeft size={24} className="text-gray-800" />
        </button>
        <h1 className="text-lg font-bold text-gray-800">Order Details</h1>
        <div className="w-10"></div>
      </header>

      <div className="flex-1 px-6 pt-6 space-y-8 pb-10">
        {/* Order Info */}
        <div>
          <h2 className="text-base font-bold text-gray-900 uppercase">Order #ORD{id}</h2>
          <p className="text-sm text-gray-400 mt-1">Placed on {orderDate}</p>
        </div>

        {/* Status Card */}
        <div className={`p-5 rounded-2xl ${isDelivered ? 'bg-green-50/50' : 'bg-orange-50/50'} border ${isDelivered ? 'border-green-100' : 'border-orange-100'}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-gray-800">Order Status</span>
            <span className={`text-sm font-bold ${isDelivered ? 'text-green-600' : 'text-orange-500'}`}>{status}</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            {isDelivered 
              ? `Your order has been delivered on ${orderDate}.` 
              : 'Your order has been placed. We will notify you once it is confirmed.'}
          </p>
        </div>

        {/* Order Items */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-gray-900">Order Items</h3>
          {orderItems.map((item) => (
            <div key={item.id} className="flex gap-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-gray-800 text-xs">{item.name}</h4>
                  <span className="text-xs font-bold text-gray-900">${item.price}</span>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-[10px] text-gray-400">
                    Size: {item.size || 'M'} | Color: {item.color || 'Default'}
                  </p>
                  <span className="text-[10px] font-bold text-gray-500">Qty: 1</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="space-y-4 pt-4 border-t border-gray-100">
          <h3 className="text-sm font-bold text-gray-900">Order Summary</h3>
          <div className="space-y-2.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-gray-500">Shipping</span>
              <span className={isDelivered ? 'text-green-600' : 'text-gray-900'}>
                {isDelivered ? 'Free' : '$0.00'}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-dashed border-gray-200">
              <span className="text-sm font-bold text-gray-900">Total</span>
              <span className="text-lg font-bold text-[#c41e1e]">${subtotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {isDelivered && (
          <button 
            onClick={() => navigate('/order/123456')}
            className="w-full py-3 text-sm font-bold text-[#c41e1e] border-2 border-[#c41e1e] rounded-xl"
          >
            Check Pending Order Example
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderDetails;
