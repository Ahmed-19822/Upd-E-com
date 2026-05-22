import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Navigate } from 'react-router-dom';
import { useStore } from './context/StoreContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgetPassword from './pages/ForgetPassword';
import ProductListing from './pages/ProductListing';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import Address from './pages/Address';
import OrderDetails from './pages/OrderDetails';
import Profile from './pages/Profile';
import BottomNav from './components/BottomNav';

const AppContent = () => {
  const { user } = useStore();
  const location = useLocation();
  const authPaths = ['/login', '/signup', '/forget-password'];
  const isAuthPage = authPaths.includes(location.pathname);

  // Redirect to signup if not logged in and not on an auth page
  if (!user && !isAuthPage) {
    return <Navigate to="/signup" replace />;
  }

  return (
    <div className={`min-h-screen bg-gray-50 flex flex-col ${!isAuthPage ? 'pb-20 lg:pb-0' : ''}`}>
      <main className={`flex-1 ${!isAuthPage ? 'max-w-7xl mx-auto w-full' : 'w-full'}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forget-password" element={<ForgetPassword />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/address" element={<Address />} />
          <Route path="/order/:id" element={<OrderDetails />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      {!isAuthPage && <BottomNav />}
    </div>
  );
};

function App() {
  return (
    <StoreProvider>
      <Router>
        <AppContent />
      </Router>
    </StoreProvider>
  );
}

export default App;
