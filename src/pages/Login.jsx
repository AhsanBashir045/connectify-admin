import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { setToken } from '../utils/auth';
import { toast } from 'react-toastify';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/auth/login', {
        email: formData.email,
        password: formData.password
      });

      if (response.data.user.role !== 'admin') {
        toast.error('Access denied. Admin privileges required.');
        return;
      }

      setToken(response.data.token);
      toast.success('Login successful!');
      navigate('/admin');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#4338ca,_#0f172a)] opacity-90"></div>
      <div className="absolute -top-20 -right-32 h-80 w-80 rounded-full bg-indigo-500 blur-3xl opacity-40"></div>
      <div className="absolute top-40 -left-10 h-72 w-72 rounded-full bg-fuchsia-500 blur-3xl opacity-30"></div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-16 sm:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-10 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl lg:grid-cols-2 lg:p-10">
          {/* Brand / mood panel */}
          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-b from-indigo-600/80 to-purple-700/80 p-8 text-white shadow-inner">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-indigo-200">Connectify Admin</p>
              <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                Manage campaigns, brands, & creators with clarity.
              </h1>
              <p className="mt-4 text-indigo-100">
                Access real-time insights, approve collaborations, and keep your marketplace running smoothly with the same polished aesthetic as the main platform.
              </p>
            </div>

            <div className="mt-10 grid gap-4 text-sm">
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-4xl font-semibold text-white">98%</p>
                <p className="text-indigo-100">Campaign approval accuracy</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-2xl font-semibold">20K+</p>
                  <p className="text-indigo-100">Influencers worldwide</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-2xl font-semibold">4.8/5</p>
                  <p className="text-indigo-100">Brand satisfaction</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="flex flex-col justify-center rounded-2xl bg-white/90 p-8 text-slate-900 shadow-lg">
            <div className="mb-8 space-y-2 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-500">Admin control room</p>
              <h2 className="text-3xl font-semibold text-slate-900">Sign in</h2>
              <p className="text-sm text-slate-500">Securely access the moderation and analytics suite.</p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-slate-600">
                    Email address
                  </label>
                  <div className="mt-2 flex items-center rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-indigo-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.034 1.897l-7.5 4.615a2.25 2.25 0 01-2.332 0L3.284 8.89a2.25 2.25 0 01-1.034-1.897V6.75" />
                    </svg>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="ml-3 w-full border-none bg-transparent text-base text-slate-900 placeholder-slate-400 focus:outline-none"
                      placeholder="admin@connectify.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="text-sm font-medium text-slate-600">
                    Password
                  </label>
                  <div className="mt-2 flex items-center rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-indigo-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-1.5 0h12a2.25 2.25 0 012.25 2.25v6a2.25 2.25 0 01-2.25 2.25h-12a2.25 2.25 0 01-2.25-2.25v-6a2.25 2.25 0 012.25-2.25z" />
                    </svg>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={formData.password}
                      onChange={handleChange}
                      className="ml-3 w-full border-none bg-transparent text-base text-slate-900 placeholder-slate-400 focus:outline-none"
                      placeholder="Enter your password"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3 text-base font-semibold text-white shadow-lg transition hover:opacity-90 disabled:opacity-60"
              >
                {loading ? 'Signing in...' : 'Access dashboard'}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>

              <p className="text-center text-xs text-slate-400">
                Secure access enabled • Session encrypted • Need help? Contact the super admin.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;