import { EyeOff, Mail, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-red-500 to-orange-600">
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12 text-white">
        <div className="max-w-md">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h1 className="text-5xl font-extrabold mb-6 tracking-tight">Experience Seamless Shopping</h1>
          <p className="text-xl text-white/80 leading-relaxed font-medium">
            Join ShopEase today and discover a world of premium products curated just for you.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="bg-white w-full max-w-md p-10 rounded-3xl shadow-2xl">
          <div className="flex flex-col items-center mb-10">
             <div className="lg:hidden w-16 h-16 bg-[#c41e1e] rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-red-100">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
            <p className="text-gray-500 mt-2 font-medium">Please enter your details</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input type="email" placeholder="john@example.com" className="input-field pl-12 bg-gray-50 border-gray-200" required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input type="password" placeholder="••••••••" className="input-field pl-12 pr-12 bg-gray-50 border-gray-200" required />
                <EyeOff className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" size={20} />
              </div>
            </div>

            <div className="flex justify-end">
              <Link to="/forget-password" title='Forget Password?' className="text-sm font-bold text-red-600 hover:text-red-700 transition-colors">
                Forgot Password?
              </Link>
            </div>

            <button type="submit" className="btn-primary py-4 text-lg bg-gradient-to-r from-red-600 to-red-500 border-none shadow-xl shadow-red-200 hover:scale-[1.02] active:scale-[0.98]">
              Login
            </button>
          </form>

          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest"><span className="px-4 bg-white text-gray-400 font-bold">Or connect with</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 border border-gray-100 py-3.5 rounded-xl font-bold hover:bg-gray-50 transition-all">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
              Google
            </button>
            <button className="flex items-center justify-center gap-2 border border-gray-100 py-3.5 rounded-xl font-bold hover:bg-gray-50 transition-all">
              <img src="https://www.svgrepo.com/show/442930/apple.svg" className="w-5 h-5" alt="Apple" />
              Apple
            </button>
          </div>

          <p className="text-center mt-10 text-gray-500 font-medium">
            Don't have an account?{' '}
            <Link to="/signup" className="text-red-600 font-bold hover:underline decoration-2 underline-offset-4">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
