import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { login, authError, token } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const success = await login(email, password);
    if (success) {
      // Redirect to home after successful login
      navigate('/');
    } else {
      setError(authError || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <section className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-xl shadow-xl p-8 border border-white/20">
        <h1 className="text-3xl font-bold text-center text-white mb-6">Sign In</h1>
        {error && (
          <div className="mb-4 text-center text-sm text-red-300" role="alert">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white mb-1">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md bg-white/20 border border-white/30 placeholder-gray-200 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-200 px-3 py-2"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-white mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md bg-white/20 border border-white/30 placeholder-gray-200 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-200 px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 mt-2 text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none rounded-md font-medium transition transform hover:scale-105"
          >
            Sign In
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-200">
          New here?{' '}
          <a href="/auth" className="text-indigo-300 underline">
            Register
          </a>
        </p>
      </div>
    </section>
  );
}
