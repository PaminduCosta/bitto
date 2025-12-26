'use client'
import { useState } from 'react'
import { GoogleLogin } from '@react-oauth/google'
import { useAuth } from '../context/AuthContext'

export default function LoginForm() {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: { 'Content-Type': 'application/json' },
      })

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to login');
      }

      // Update context
      login({
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
      });

      setStatus('success')
      setMessage('Login successful! Redirecting...')
      setFormData({ email: '', password: '' })
      setTimeout(() => {
        window.location.href = '/';
      }, 1000)
    } catch (error: any) {
      setStatus('error')
      setMessage(error.message || 'Invalid credentials. Please try again.')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-5xl">
        <div className="rounded-lg shadow-lg overflow-hidden flex flex-col lg:flex-row bg-white">
          {/* Left Side - Image */}
          <div className="w-full lg:w-1/2 relative h-64 lg:h-auto">
            <img
              src="/loginImg.jpg"
              alt="Login illustration"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
            <div>
              <h2 className="text-4xl font-bold mb-2 text-gray-900">
                <em className='text-4xl font-bold not-italic text-[#0FFCBE]'>Welcome</em> <em className='text-4xl font-bold not-italic text-[#106EBE]'>back</em>
              </h2>
              <p className="text-gray-600 mb-8">Sign in to your account to continue</p>

              <form onSubmit={onSubmit} className="space-y-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm
                              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm
                              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 mr-2" />
                    <span className="text-gray-600">Remember me</span>
                  </label>
                  <a href="#" className="text-[#106EBE] hover:underline font-medium">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full rounded-lg bg-cyan-400 px-6 py-3 text-sm font-semibold text-blue-700
                            hover:bg-cyan-300 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2
                            disabled:opacity-60 disabled:cursor-not-allowed mt-6"
                >
                  {status === 'loading' ? 'Signing in...' : 'Sign In'}
                </button>
              </form>

              {message && (
                <p
                  className={`mt-4 text-sm font-medium text-center ${status === 'success' ? 'text-green-600' : 'text-red-600'
                    }`}
                  aria-live="polite"
                  role="status"
                >
                  {message}
                </p>
              )}

              <p className="mt-6 text-center text-sm text-gray-600">
                Don't have an account?{' '}
                <a href="/signup" className="text-[#106EBE] hover:underline font-medium">
                  Sign up
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}