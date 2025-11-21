import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { loginUser, registerUser } from '../features/auth/authSlice';

const AuthPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { status, error } = useSelector((state) => state.auth);
  const [mode, setMode] = useState('login');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const isRegister = mode === 'register';

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isRegister) {
      const result = await dispatch(registerUser(formData));
      if (registerUser.fulfilled.match(result)) {
        setMode('login');
      }
      return;
    }
    const result = await dispatch(loginUser({ email: formData.email, password: formData.password }));
    if (loginUser.fulfilled.match(result)) {
      const redirect = location.state?.from || '/';
      navigate(redirect);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">
            {isRegister ? 'Create account' : 'Welcome back'}
          </p>
          <h2 className="text-2xl font-bold text-gray-900">
            {isRegister ? 'Join the marketplace' : 'Sign in to continue'}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setMode(isRegister ? 'login' : 'register')}
          className="text-sm text-indigo-600"
        >
          {isRegister ? 'Have an account?' : 'Need an account?'}
        </button>
      </div>
      {error && <p className="text-sm text-red-500 mb-3">{error}</p>}
      <form className="space-y-4" onSubmit={handleSubmit}>
        {isRegister && (
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold disabled:opacity-60"
        >
          {status === 'loading'
            ? 'Please wait...'
            : isRegister
            ? 'Create account'
            : 'Sign in'}
        </button>
      </form>
    </div>
  );
};

export default AuthPage;
