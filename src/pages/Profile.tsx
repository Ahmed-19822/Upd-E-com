import { User, Mail, Settings, MapPin, Bell, Shield, LogOut, ChevronRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/signup');
  };

  const menuItems = [
    { icon: MapPin, label: 'My Addresses', path: '/address' },
    { icon: Bell, label: 'Notifications', path: '#' },
    { icon: Shield, label: 'Privacy Policy', path: '#' },
    { icon: Settings, label: 'Settings', path: '#' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Profile Header */}
      <div className="bg-white px-6 pt-12 pb-8 rounded-b-[3rem] shadow-sm">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-gradient-to-br from-[#c41e1e] to-red-600 rounded-3xl flex items-center justify-center text-white mb-4 shadow-xl shadow-red-100">
            <User size={48} strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-black text-gray-900">{user?.name || 'Guest User'}</h1>
          <div className="flex items-center gap-2 text-gray-500 font-bold text-sm mt-1">
            <Mail size={16} />
            <span>{user?.email || 'guest@example.com'}</span>
          </div>
          <button className="mt-6 bg-gray-50 text-gray-800 px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest border border-gray-100 hover:bg-gray-100 transition-colors">
            Edit Profile
          </button>
        </div>
      </div>

      <div className="px-6 py-8 space-y-4">
        <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest ml-2 mb-2">Account Settings</h3>
        
        {menuItems.map((item, idx) => (
          <button
            key={idx}
            onClick={() => item.path !== '#' && navigate(item.path)}
            className="w-full bg-white p-5 rounded-[2rem] flex items-center justify-between group hover:shadow-lg transition-all border border-transparent hover:border-gray-100"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-600 group-hover:bg-[#c41e1e] group-hover:text-white transition-colors">
                <item.icon size={20} />
              </div>
              <span className="font-bold text-gray-800">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-gray-400" />
          </button>
        ))}

        <button
          onClick={handleLogout}
          className="w-full bg-red-50 p-5 rounded-[2rem] flex items-center justify-between group hover:bg-red-100 transition-all border border-red-100/50 mt-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-red-600">
              <LogOut size={20} />
            </div>
            <span className="font-bold text-red-600">Logout</span>
          </div>
          <ChevronRight size={18} className="text-red-400" />
        </button>
      </div>
    </div>
  );
};

export default Profile;
