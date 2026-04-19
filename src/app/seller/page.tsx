'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase, getUser } from '@/lib/supabase'
import Link from 'next/link'

interface Product {
  id: string
  name: string
  price: number
  category: string
  stock: number
  is_active: boolean
}

interface Order {
  id: string
  status: string
  total_amount: number
  created_at: string
}

export default function SellerDashboard() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [stats, setStats] = useState({ totalSales: 0, totalOrders: 0, totalProducts: 0 })
  const [loading, setLoading] = useState(true)
  const [sellerId, setSellerId] = useState<string | null>(null)

  useEffect(() => {
    const checkSellerAccess = async () => {
      const { user } = await getUser()
      if (!user) {
        router.push('/auth/login')
        return
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (!profile || (profile.role !== 'seller' && profile.role !== 'admin')) {
        router.push('/')
        return
      }

      setSellerId(user.id)
      fetchData(user.id)
    }
    checkSellerAccess()
  }, [router])

  const fetchData = async (id: string) => {
    setLoading(true)
    const { data: productsData } = await supabase
      .from('products')
      .select('*')
      .eq('seller_id', id)

    const { data: ordersData } = await supabase
      .from('order_items')
      .select(`
        order_id,
        price_at_purchase,
        quantity,
        orders(status, created_at)
      `)
      .in('product_id', productsData?.map(p => p.id) || [])

    if (productsData) {
      setProducts(productsData)
      setStats(prev => ({
        ...prev,
        totalProducts: productsData.length
      }))
    }

    if (ordersData) {
      const uniqueOrders = Array.from(
        new Map(
          ordersData.map((item: any) => [item.order_id, item])
        ).values()
      )
      setOrders(uniqueOrders.map((item: any) => ({
        id: item.order_id,
        status: item.orders?.status,
        total_amount: item.price_at_purchase * item.quantity,
        created_at: item.orders?.created_at
      })))

      const totalSales = ordersData.reduce((sum, item: any) => sum + (item.price_at_purchase * item.quantity), 0)
      setStats(prev => ({
        ...prev,
        totalSales,
        totalOrders: uniqueOrders.length
      }))
    }

    setLoading(false)
  }

  const deleteProduct = async (productId: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return
    await supabase.from('products').delete().eq('id', productId)
    if (sellerId) fetchData(sellerId)
  }

  if (loading) return <div className="text-center py-10">Loading...</div>

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Seller Dashboard</h1>
        <Link
          href="/seller/add-product"
          className="bg-black text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-800"
        >
          Add Product
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-gray-600 text-sm font-semibold">Total Sales</h3>
          <p className="text-3xl font-bold mt-2">${stats.totalSales.toFixed(2)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-gray-600 text-sm font-semibold">Orders</h3>
          <p className="text-3xl font-bold mt-2">{stats.totalOrders}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-gray-600 text-sm font-semibold">Products</h3>
          <p className="text-3xl font-bold mt-2">{stats.totalProducts}</p>
        </div>
      </div>

      {/* Products */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">Your Products</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Category</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Price</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Stock</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t">
                  <td className="px-6 py-3 text-sm">{product.name}</td>
                  <td className="px-6 py-3 text-sm capitalize">{product.category}</td>
                  <td className="px-6 py-3 text-sm">${product.price}</td>
                  <td className="px-6 py-3 text-sm">{product.stock}</td>
                  <td className="px-6 py-3 text-sm">
                    <span className={`px-2 py-1 rounded text-sm ${
                      product.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {product.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-sm space-x-2">
                    <Link
                      href={`/seller/edit-product/${product.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">Order ID</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Amount</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="border-t">
                  <td className="px-6 py-3 text-sm">{order.id.slice(0, 8)}...</td>
                  <td className="px-6 py-3 text-sm">${order.total_amount.toFixed(2)}</td>
                  <td className="px-6 py-3 text-sm capitalize">{order.status}</td>
                  <td className="px-6 py-3 text-sm">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}