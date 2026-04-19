'use client'

import { Search, ShoppingCart, User, LogOut, Package } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useCart } from '@/lib/cart'
import { getUser, signOut, supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

interface UserProfile {
  id: string
  email: string
  role: string
  full_name?: string
}

const Header = () => {
  const { cart } = useCart()
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [user, setUser] = useState<UserProfile | null>(null)
  const [profile, setProfile] = useState<{ role: string } | null>(null)

  useEffect(() => {
    const checkUser = async () => {
      const { user: authUser } = await getUser()
      if (authUser) {
        setUser(authUser as UserProfile)
        const { data } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', authUser.id)
          .single()
        setProfile(data)
      }
    }
    checkUser()
  }, [])

  const handleLogout = async () => {
    await signOut()
    setUser(null)
    setProfile(null)
    router.push('/')
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (search.trim()) {
      router.push(`/products?search=${encodeURIComponent(search)}`)
    }
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-black tracking-tight">ERAFITS</Link>
          
          <nav className="hidden md:flex space-x-8">
            <Link href="/products" className="text-gray-700 hover:text-black font-medium transition-colors">Products</Link>
            <Link href="/about" className="text-gray-700 hover:text-black font-medium transition-colors">About</Link>
            <Link href="/help" className="text-gray-700 hover:text-black font-medium transition-colors">Help</Link>
          </nav>

          <div className="flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-black text-sm w-48 lg:w-64"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </form>

            <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ShoppingCart className="h-6 w-6 text-gray-700" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                  {cart.length}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-medium">
                    {user.email[0].toUpperCase()}
                  </div>
                </button>
                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <div className="px-4 py-3 border-b bg-gray-50">
                    <p className="text-sm font-medium text-gray-900 truncate">{user.email}</p>
                    <p className="text-xs text-gray-500 capitalize">{profile?.role || 'user'}</p>
                  </div>
                  <div className="py-1">
                    <Link href="/orders" className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <Package className="h-4 w-4" />
                      <span>My Orders</span>
                    </Link>
                    
                    {(profile?.role === 'seller' || profile?.role === 'admin') && (
                      <Link href="/seller" className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        <Package className="h-4 w-4" />
                        <span>Seller Dashboard</span>
                      </Link>
                    )}
                    
                    {profile?.role === 'admin' && (
                      <Link href="/admin" className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        <Package className="h-4 w-4" />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}
                    
                    <div className="border-t my-1"></div>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-3">
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link href="/auth/login" className="flex items-center space-x-1 px-4 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors text-sm font-medium">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Sign In</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header