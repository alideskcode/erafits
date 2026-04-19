'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { useCart } from '@/lib/cart'
import { Product } from '@/lib/types'

export default function ProductDetailPage() {
  const params = useParams()
  const { addToCart } = useCart()

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  useEffect(() => {
    const fetchProduct = async () => {
      if (!params?.id) return

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', params.id)
        .eq('is_active', true)
        .single()

      if (error) {
        console.error(error)
      }

      if (data) {
        const formattedProduct: Product = {
          id: data.id,
          name: data.name,
          description: data.description,
          price: Number(data.price) || 0,
          images: data.images || [],
          category: data.category,
          variants: {
            sizes: data.sizes || ['S', 'M', 'L', 'XL'],
            colors: data.colors || ['Black', 'White']
          },
          seller_id: data.seller_id,
          stock: Number(data.stock) || 0,
          created_at: data.created_at
        }

        setProduct(formattedProduct)
        setSelectedSize(formattedProduct.variants.sizes[0] || 'M')
        setSelectedColor(formattedProduct.variants.colors[0] || 'Black')
      }

      setLoading(false)
    }

    fetchProduct()
  }, [params?.id])

  const handleAddToCart = () => {
    if (!product) return

    addToCart(
      product,
      {
        size: selectedSize,
        color: selectedColor
      },
      quantity
    )

    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link href="/products" className="underline">
          Back to Products
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-2 gap-8">

        {/* IMAGE */}
        <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              No Image
            </div>
          )}
        </div>

        {/* DETAILS */}
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-xl font-semibold mt-2">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-sm mt-2 text-gray-500">
            {product.stock > 0
              ? `In stock (${product.stock})`
              : 'Out of stock'}
          </p>

          {/* SIZE */}
          <div className="mt-6">
            <p className="font-semibold mb-2">Size</p>
            <div className="flex gap-2">
              {product.variants.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1 border ${
                    selectedSize === size ? 'bg-black text-white' : ''
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* COLOR */}
          <div className="mt-6">
            <p className="font-semibold mb-2">Color</p>
            <div className="flex gap-2">
              {product.variants.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-3 py-1 border ${
                    selectedColor === color ? 'bg-black text-white' : ''
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* QUANTITY */}
          <div className="mt-6 flex items-center gap-3">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              -
            </button>
            <span>{quantity}</span>
            <button
              onClick={() =>
                setQuantity(Math.min(product.stock || 10, quantity + 1))
              }
            >
              +
            </button>
          </div>

          {/* ADD TO CART */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="mt-6 w-full bg-black text-white py-3 rounded"
          >
            {addedToCart ? 'Added!' : 'Add to Cart'}
          </button>

          <Link href="/products" className="block mt-4 underline text-center">
            Back
          </Link>
        </div>
      </div>
    </div>
  )
}