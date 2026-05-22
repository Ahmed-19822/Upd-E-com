import { Home, Grid, Heart, ShoppingCart, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const BottomNav = () => {
  const { cart } = useStore();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Grid, label: 'Categories', path: '/products' },
    { icon: Heart, label: 'Wishlist', path: '/wishlist' },
    { icon: ShoppingCart, label: 'Cart', path: '/cart', badge: cartCount },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 px-6 py-2 flex justify-between items-center z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.label}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 ${
              isActive ? 'text-[#c41e1e]' : 'text-gray-400'
            }`
          }
        >
          <div className="relative">
            <item.icon size={22} strokeWidth={2.5} />
            {item.badge !== undefined && item.badge > 0 && (
              <span className="absolute -top-1 -right-2 bg-[#c41e1e] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium uppercase tracking-wider">
            {item.label}
          </span>
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
