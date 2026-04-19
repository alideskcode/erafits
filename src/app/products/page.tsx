'use client'

import { useState, useEffect, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductCard from '@/components/ProductCard'
import { supabase } from '@/lib/supabase'
import { Product } from '@/lib/types'

function ProductsContent() {
  const searchParams = useSearchParams()
  const categoryFilter = searchParams.get('category')

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState<'name' | 'price-low' | 'price-high'>('name')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      if (data) {
        setProducts(data.map(p => ({
          id: p.id,
          name: p.name,
          description: p.description,
          price: p.price,
          images: p.images || [],
          category: p.category,
          variants: {
            sizes: p.sizes || ['S', 'M', 'L', 'XL'],
            colors: p.colors || ['Black', 'White']
          },
          seller_id: p.seller_id,
          stock: p.stock,
          created_at: p.created_at
        })))
      }
      setLoading(false)
    }
    fetchProducts()
  }, [])

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products
    if (categoryFilter) filtered = filtered.filter(p => p.category === categoryFilter)
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    if (selectedSizes.length > 0) filtered = filtered.filter(p => selectedSizes.some(s => p.variants.sizes.includes(s)))
    if (selectedColors.length > 0) filtered = filtered.filter(p => selectedColors.some(c => p.variants.colors.includes(c)))
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price
        case 'price-high': return b.price - a.price
        default: return a.name.localeCompare(b.name)
      }
    })
  }, [products, categoryFilter, sortBy, priceRange, selectedSizes, selectedColors])

  const allSizes = Array.from(new Set(products.flatMap(p => p.variants.sizes)))
  const allColors = Array.from(new Set(products.flatMap(p => p.variants.colors)))

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-center min-h-[400px]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div></div>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Products</h1>
        <p className="text-gray-600">{filteredAndSortedProducts.length} products found</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-1/4">
          <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-6 sticky top-4">
            <div>
              <h3 className="font-semibold mb-3">Category</h3>
              <select
                value={categoryFilter || ''}
                onChange={(e) => {
                  const url = new URL(window.location.href)
                  e.target.value ? url.searchParams.set('category', e.target.value) : url.searchParams.delete('category')
                  window.location.href = url.toString()
                }}
                className="w-full p-2 border border-gray-300 rounded-lg"
              >
                <option value="">All Categories</option>
                <option value="shirts">Shirts</option>
                <option value="t-shirts">T-Shirts</option>
                <option value="jeans">Jeans</option>
                <option value="hoodies">Hoodies</option>
              </select>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Price Range</h3>
              <div className="flex gap-2">
                <input type="number" placeholder="Min" value={priceRange[0]} onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])} className="w-1/2 p-2 border rounded-lg" />
                <input type="number" placeholder="Max" value={priceRange[1]} onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])} className="w-1/2 p-2 border rounded-lg" />
              </div>
            </div>
            {allSizes.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Sizes</h3>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map(size => (
                    <button key={size} onClick={() => setSelectedSizes(selectedSizes.includes(size) ? selectedSizes.filter(s => s !== size) : [...selectedSizes, size])}
                      className={`px-3 py-1 border rounded-lg text-sm ${selectedSizes.includes(size) ? 'bg-black text-white' : 'bg-white'}`}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {allColors.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Colors</h3>
                <div className="flex flex-wrap gap-2">
                  {allColors.map(color => (
                    <button key={color} onClick={() => setSelectedColors(selectedColors.includes(color) ? selectedColors.filter(c => c !== color) : [...selectedColors, color])}
                      className={`px-3 py-1 border rounded-lg text-sm ${selectedColors.includes(color) ? 'bg-black text-white' : 'bg-white'}`}>
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
        <main className="lg:w-3/4">
          <div className="flex justify-between items-center mb-6">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="p-2 border border-gray-300 rounded-lg">
              <option value="name">Sort by: Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
          {filteredAndSortedProducts.length === 0 ? (
            <div className="text-center py-16 bg-white border rounded-lg"><p className="text-gray-500">No products found</p></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSortedProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading products...</div>}>
      <ProductsContent />
    </Suspense>
  )
}