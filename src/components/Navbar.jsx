import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../features/auth/authSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart.cart?.items || []);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/');
  };

  return (
    <header className="bg-white shadow">
      <nav className="container mx-auto px-4 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          E-Commerce
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'text-indigo-600' : 'text-gray-600')}>
            Home
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => (isActive ? 'text-indigo-600' : 'text-gray-600')}>
            Cart ({cartCount})
          </NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={({ isActive }) => (isActive ? 'text-indigo-600' : 'text-gray-600')}>
              Admin
            </NavLink>
          )}
        </div>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm text-gray-600">Hello, {user.name}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2 bg-gray-900 text-white rounded-md text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium"
            >
              Sign in
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

