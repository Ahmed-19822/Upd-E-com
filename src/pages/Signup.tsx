import { EyeOff, User, Mail, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { useState } from 'react';

const Signup = () => {
  const navigate = useNavigate();
  const { setUser } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      name: formData.name,
      email: formData.email
    });
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="bg-white w-full max-w-md p-10 rounded-3xl shadow-2xl">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-extrabold text-gray-900">Join ShopEase</h1>
            <p className="text-gray-500 mt-2 font-medium">Start your shopping journey today</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Enter your name" 
                  className="input-field pl-12 bg-gray-50" 
                  required 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="input-field pl-12 bg-gray-50" 
                  required 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input type="password" placeholder="••••••••" className="input-field pl-11 pr-4 bg-gray-50" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Confirm</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input type="password" placeholder="••••••••" className="input-field pl-11 pr-4 bg-gray-50" required />
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 py-4">
              <input type="checkbox" className="mt-1 w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-600 cursor-pointer" id="terms" required />
              <label htmlFor="terms" className="text-sm text-gray-500 leading-snug cursor-pointer">
                I agree to the <span className="text-indigo-600 font-bold hover:underline">Terms & Conditions</span> and <span className="text-indigo-600 font-bold hover:underline">Privacy Policy</span>
              </label>
            </div>

            <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-indigo-100 hover:scale-[1.02] active:scale-[0.98] transition-all">
              Create Account
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-gray-500 font-medium">
              Already have an account?{' '}
              <Link to="/login" className="text-indigo-600 font-extrabold hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12 text-white">
        <div className="max-w-md text-right">
          <h2 className="text-4xl font-extrabold mb-6 leading-tight">Elevate Your Lifestyle with Every Purchase.</h2>
          <p className="text-xl text-white/80 font-medium italic">
            "Shopping is my therapy, and ShopEase is my sanctuary."
          </p>
          <div className="mt-12 flex justify-end gap-4">
            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
              <p className="text-3xl font-bold">50k+</p>
              <p className="text-xs font-bold uppercase tracking-wider opacity-60">Happy Users</p>
            </div>
            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
              <p className="text-3xl font-bold">200+</p>
              <p className="text-xs font-bold uppercase tracking-wider opacity-60">Top Brands</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
