import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const ForgetPassword = () => {
  return (
    <div className="flex flex-col min-h-screen px-6 pt-12 pb-8 bg-white">
      <div className="flex flex-col items-center mb-10 text-center">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6">
          <Mail className="w-10 h-10 text-[#c41e1e]" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Forgot Password</h1>
        <p className="text-gray-500 mt-3 font-medium px-4">
          No worries! Enter your email and we'll send you a link to reset your password.
        </p>
      </div>

      <form className="space-y-8">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="input-field"
            required
          />
        </div>

        <button type="submit" className="btn-primary shadow-lg shadow-red-200">
          Send Reset Link
        </button>
      </form>

      <div className="mt-auto text-center pt-8">
        <Link to="/login" className="text-gray-600 font-bold flex items-center justify-center gap-2">
          Back to <span className="text-[#c41e1e]">Login</span>
        </Link>
      </div>
    </div>
  );
};

export default ForgetPassword;
