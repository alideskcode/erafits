'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { signIn, getUser } from '@/lib/supabase'

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const message = searchParams.get('message')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const checkUser = async () => {
      const { user } = await getUser()
      if (user) {
        router.push('/')
      }
    }
    checkUser()
  }, [router])

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { data, error: authError } = await signIn(email, password)

    if (authError) {
      setError(authError.message)
      setLoading(false)
      return
    }

    if (data?.user) {
      router.push('/')
    }
  }

  const fillDemoCredentials = (role: 'admin' | 'seller' | 'user') => {
    const demoAccounts = {
      admin: { email: 'admin@erafits.com', password: 'Admin123!' },
      seller: { email: 'seller@erafits.com', password: 'Seller123!' },
      user: { email: 'user@erafits.com', password: 'User123!' }
    }
    const account = demoAccounts[role]
    setEmail(account.email)
    setPassword(account.password)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-center mb-6">Sign In</h1>

        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded mb-4 text-xs">
          <strong>Demo Mode:</strong> Click a role below to quickly test the app with demo credentials. Works without Supabase setup!
        </div>

        {message && (
          <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded mb-4">
            {message}
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSignIn} className="space-y-4">
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@erafits.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-800 disabled:opacity-50"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        {/* Demo Credentials Section */}
        <div className="mt-6 border-t pt-6">
          <p className="text-xs text-gray-500 text-center mb-3 font-semibold">DEMO CREDENTIALS</p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => fillDemoCredentials('admin')}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs py-2 px-2 rounded border border-gray-300 font-medium transition"
            >
              <div className="font-semibold">Admin</div>
              <div className="text-xs text-gray-600">demo</div>
            </button>
            <button
              type="button"
              onClick={() => fillDemoCredentials('seller')}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs py-2 px-2 rounded border border-gray-300 font-medium transition"
            >
              <div className="font-semibold">Seller</div>
              <div className="text-xs text-gray-600">demo</div>
            </button>
            <button
              type="button"
              onClick={() => fillDemoCredentials('user')}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs py-2 px-2 rounded border border-gray-300 font-medium transition"
            >
              <div className="font-semibold">Customer</div>
              <div className="text-xs text-gray-600">demo</div>
            </button>
          </div>
          <p className="text-xs text-gray-500 text-center mt-3">
            Click a role above to auto-fill demo credentials
          </p>
        </div>

        <p className="text-center text-gray-600 mt-4">
          Don't have an account?{' '}
          <Link href="/auth/signup" className="text-black font-semibold hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <LoginForm />
    </Suspense>
  )
}