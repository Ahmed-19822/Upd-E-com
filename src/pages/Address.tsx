import { ChevronLeft, Plus, Edit2, Trash2, Home, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Address = () => {
  const navigate = useNavigate();

  const addresses = [
    {
      id: 1,
      type: 'Home',
      icon: Home,
      name: 'John Doe',
      address: '123, Green Street, New York, NY 10001, USA',
      phone: '+1 9876543210',
      isDefault: true,
    },
    {
      id: 2,
      type: 'Work',
      icon: Briefcase,
      name: 'John Doe',
      address: '456, Park Avenue, New York, NY 10022, USA',
      phone: '+1 9876543210',
      isDefault: false,
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 sticky top-0 bg-white z-40">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ChevronLeft size={24} className="text-gray-800" />
        </button>
        <h1 className="text-lg font-bold text-gray-800">My Addresses</h1>
        <button className="p-2 -mr-2">
          <Plus size={24} className="text-gray-800" />
        </button>
      </header>

      <div className="flex-1 px-6 space-y-6 pb-40 pt-4">
        {addresses.map((addr) => (
          <div key={addr.id} className="p-5 rounded-2xl border-2 border-gray-100 hover:border-[#c41e1e]/20 transition-colors relative">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <addr.icon size={18} className="text-gray-600" />
                <span className="font-bold text-gray-800">{addr.type}</span>
              </div>
              {addr.isDefault && (
                <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded border border-green-100">
                  Default
                </span>
              )}
            </div>
            
            <div className="space-y-1">
              <p className="font-bold text-sm text-gray-800">{addr.name}</p>
              <p className="text-xs text-gray-500 leading-relaxed max-w-[200px]">{addr.address}</p>
              <p className="text-xs text-gray-500">{addr.phone}</p>
            </div>

            <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-50">
              <button className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
                <Edit2 size={14} />
                Edit
              </button>
              <button className="flex items-center gap-1.5 text-xs font-bold text-red-500 ml-auto">
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          </div>
        ))}

        <button 
          onClick={() => navigate('/order/123456')}
          className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-md px-6 py-6 bg-white border-t border-gray-100"
        >
          <div className="btn-primary flex items-center justify-center gap-2">
            <Plus size={20} />
            Add New Address
          </div>
        </button>
      </div>
    </div>
  );
};

export default Address;
