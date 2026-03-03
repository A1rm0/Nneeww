
import React, { useState } from 'react';

interface LoginProps {
  onLogin: (success: boolean) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('api/auth.php?action=login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const result = await response.json();
      if (result.success) {
        onLogin(true);
      } else {
        setError(result.error || 'Invalid username or password');
      }
    } catch (err) {
      setError('Connection to server failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4">
      <div className="max-w-md w-full glass-effect rounded-2xl p-8 space-y-8 shadow-2xl">
        <div className="text-center">
          <div className="inline-block p-3 rounded-xl bg-pink-500 mb-4">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.525.02c1.31-.036 2.612.113 3.847.44V5.11c-.75-.24-1.53-.34-2.32-.31-1.06.04-1.92.42-2.52 1.05-.53.56-.81 1.35-.81 2.27v2.8h5.27l-.69 5.37h-4.58v13.6h-6.2v-13.6h-3.41v-5.37h3.41v-3.8c0-2.31.73-4.08 2.15-5.3C5.64.48 7.42.02 9.53.02z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold tracking-tight">TokFlow</h2>
          <p className="mt-2 text-slate-400">Bulk TikTok Scheduler for Creators</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-lg text-sm">
              {error}
            </div>
          )}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                placeholder="admin"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-3 px-4 rounded-lg bg-pink-500 hover:bg-pink-600 disabled:bg-slate-700 text-white font-semibold shadow-lg shadow-pink-500/20 transition-all active:scale-95"
          >
            {loading ? 'Authenticating...' : 'Sign in'}
          </button>
        </form>

        <div className="text-center text-xs text-slate-500">
          <p>Login to your secure TokFlow portal.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
