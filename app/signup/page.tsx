'use client'
import { useState } from 'react'
import { GoogleLogin } from '@react-oauth/google'

export default function SignUpForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
    phone: ''
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      setStatus('error')
      setMessage('Passwords do not match.')
      return
    }

    if (formData.password.length < 8) {
      setStatus('error')
      setMessage('Password must be at least 8 characters.')
      return
    }

    setStatus('loading')
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          address: {
            type: 'shipping',
            fullName: formData.name,
            street: formData.street,
            city: formData.city,
            state: formData.state,
            postalCode: formData.postalCode,
            country: formData.country,
            phone: formData.phone,
            isDefault: true
          }
        }),
        headers: { 'Content-Type': 'application/json' },
      })

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to sign up');
      }

      setStatus('success')
      setMessage('Account created successfully! Redirecting...')
      setFormData({ name: '', email: '', password: '', confirmPassword: '', street: '', city: '', state: '', postalCode: '', country: '', phone: '' })
      setTimeout(() => {
        window.location.href = '/';
      }, 2000)
    } catch (error: any) {
      setStatus('error')
      setMessage(error.message || 'Sign up failed. Please try again.')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4 py-8">
      <div className="w-full max-w-5xl">
        <div className="rounded-lg shadow-lg overflow-hidden flex flex-col lg:flex-row bg-white">
          {/* Left Side - Image */}
          <div className="w-full lg:w-1/2 relative h-64 lg:h-auto">
            <img
              src="/signupImg.jpg"
              alt="Sign up illustration"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Side - Sign Up Form */}
          <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center overflow-y-auto max-h-screen">
            <div>
              <h2 className="text-4xl font-bold mb-2 text-gray-900">
                <em className='text-4xl font-bold not-italic text-[#0FFCBE]'>Create your</em> <em className='text-4xl font-bold not-italic text-[#106EBE]'>account</em>
              </h2>
              <p className="text-gray-600 mb-6">Join us today and get started</p>

              <form onSubmit={onSubmit} className="space-y-3">
                {/* Personal Info */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm
                              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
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
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm
                              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                      Password
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      required
                      autoComplete="new-password"
                      placeholder="Min. 8 characters"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm
                                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                      Confirm Password
                    </label>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      required
                      autoComplete="new-password"
                      placeholder="Confirm password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm
                                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Address Section */}
                <div className="border-t pt-3 mt-3">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Shipping Address</h3>

                  <div className="space-y-3">
                    <div>
                      <label htmlFor="street" className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                      <input
                        id="street"
                        name="street"
                        type="text"
                        required
                        placeholder="123 Main St"
                        value={formData.street}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
                        <input
                          id="city"
                          name="city"
                          type="text"
                          required
                          placeholder="Colombo"
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">State/Province</label>
                        <input
                          id="state"
                          name="state"
                          type="text"
                          required
                          placeholder="Western"
                          value={formData.state}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                        <input
                          id="postalCode"
                          name="postalCode"
                          type="text"
                          required
                          placeholder="10100"
                          value={formData.postalCode}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                        <input
                          id="country"
                          name="country"
                          type="text"
                          required
                          placeholder="Sri Lanka"
                          value={formData.country}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="+94 77 123 4567"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-start pt-2">
                  <input
                    id="terms"
                    type="checkbox"
                    required
                    className="rounded border-gray-300 mr-2 mt-1"
                  />
                  <label htmlFor="terms" className="text-xs text-gray-600">
                    I agree to the{' '}
                    <a href="#" className="text-[#106EBE] hover:underline font-medium">
                      Terms of Service
                    </a>
                    {' '}and{' '}
                    <a href="#" className="text-[#106EBE] hover:underline font-medium">
                      Privacy Policy
                    </a>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full rounded-lg bg-cyan-400 px-6 py-2 text-sm font-semibold text-blue-700
                            hover:bg-cyan-300 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2
                            disabled:opacity-60 disabled:cursor-not-allowed mt-4"
                >
                  {status === 'loading' ? 'Creating account...' : 'Sign Up'}
                </button>

                <div className="relative mt-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-2 bg-white text-gray-500">Or sign up with</span>
                  </div>
                </div>

                <div className="mt-4 flex justify-center">
                  <GoogleLogin
                    onSuccess={async (credentialResponse) => {
                      setStatus('loading')
                      try {
                        const res = await fetch('/api/auth/google-signup', {
                          method: 'POST',
                          body: JSON.stringify({ token: credentialResponse.credential }),
                          headers: { 'Content-Type': 'application/json' },
                        })
                        if (!res.ok) throw new Error('Failed')
                        setStatus('success')
                        setMessage('Account created successfully! Redirecting...')
                        setTimeout(() => {
                          window.location.href = '/';
                        }, 2000)
                      } catch {
                        setStatus('error')
                        setMessage('Google sign up failed. Please try again.')
                      }
                    }}
                    onError={() => {
                      setStatus('error')
                      setMessage('Google sign up failed. Please try again.')
                    }}
                  />
                </div>
              </form>

              {message && (
                <p
                  className={`mt-3 text-sm font-medium text-center ${status === 'success' ? 'text-green-600' : 'text-red-600'}`}
                  aria-live="polite"
                  role="status"
                >
                  {message}
                </p>
              )}

              <p className="mt-4 text-center text-sm text-gray-600">
                Already have an account?{' '}
                <a href="/login" className="text-[#106EBE] hover:underline font-medium">
                  Sign in
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}