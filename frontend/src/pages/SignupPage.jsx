import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function SignupPage() {
  const { register, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await register(name, email, password, phone);
    if (res.success) {
      navigate('/');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 bg-white dark:bg-brand-darkSurface border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-xl">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 text-center">Create Account</h1>
      <p className="text-xs text-slate-400 text-center mb-6">Join ApexMarket to start shopping</p>

      {error && <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg mb-4 text-center">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2.5 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue dark:text-white"
            placeholder="John Doe"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2.5 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue dark:text-white"
            placeholder="john@example.com"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2.5 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue dark:text-white"
            placeholder="+91 9876543210"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-3 py-2.5 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue dark:text-white"
            placeholder="••••••••"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-xs py-3 rounded-xl transition shadow-lg"
        >
          {loading ? 'Creating Account...' : 'Register'}
        </button>
      </form>

      <p className="text-xs text-center text-slate-500 mt-6">
        Already registered? <Link to="/login" className="text-brand-blue font-bold hover:underline">Sign In</Link>
      </p>
    </div>
  );
}