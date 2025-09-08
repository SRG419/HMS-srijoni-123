'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    user: '',
    password: ''
  });

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would handle authentication here
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Main Container */}
      <div className="max-w-6xl w-full mx-auto flex shadow-2xl rounded-3xl overflow-hidden">
        {/* Left Side - Hospital Image/Info */}
        <div className="hidden lg:flex lg:w-1/2 bg-blue-600 text-white p-12 flex-col justify-between relative">
          <div className="relative z-10">
            <h1 className="text-4xl font-bold mb-6">
              Srijoni Healing Home
            </h1>
            <p className="text-xl mb-8">
              Caring for Life, Healing with Compassion
            </p>
            <div className="space-y-4 text-blue-100">
              <p>✓ State-of-the-art facilities</p>
              <p>✓ Expert healthcare professionals</p>
              <p>✓ 24/7 emergency services</p>
              <p>✓ Patient-centered care</p>
            </div>
          </div>
          <div className="relative z-10">
            <p className="text-sm text-blue-100">
              "Your health is our priority"
            </p>
          </div>
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-blue-700 opacity-20 pattern-cross-dots-xl"></div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 bg-white p-12">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
              <p className="text-gray-600">Please sign in to your account</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* User Field */}
              <div>
                <label htmlFor="user" className="block text-sm font-medium text-gray-700 mb-1">
                  Username
                </label>
                <input
                  id="user"
                  name="user"
                  type="text"
                  required
                  value={formData.user}
                  onChange={e => setFormData({ ...formData, user: e.target.value })}
                  className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150 ease-in-out"
                  placeholder="Enter your username"
                />
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150 ease-in-out"
                  placeholder="Enter your password"
                />
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember_me"
                    name="remember_me"
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember_me" className="ml-2 block text-sm text-gray-700">
                    Remember me
                  </label>
                </div>
                <div className="text-sm">
                  <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                    Forgot your password?
                  </a>
                </div>
              </div>

              {/* Submit Button */}
              <Button type="submit" className="w-full py-3 text-lg">
                Sign In
              </Button>
            </form>

            {/* Help Text */}
            <p className="mt-8 text-center text-sm text-gray-600">
              Need help? Contact support at{' '}
              <a href="mailto:support@srionihealinghome.com" className="text-blue-600 hover:text-blue-500">
                support@srionihealinghome.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
