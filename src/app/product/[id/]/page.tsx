'use client'

import { useParams } from 'next/navigation'
import { useState } from 'react'
import Image from 'next/image'
import { useCart } from '@/lib/cart'
import { mockProducts } from '@/lib/mockData'
import ProductCard from '@/components/ProductCard'

export default function ProductPage() {
  const params = useParams()
  const id = params.id as string
  const product = mockProducts.find(p => p.id === id)
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)

  if (!product) return <div>Product not found</div>

  const relatedProducts = mockProducts.filter(p => p.category === product.category && p.id !== id).slice(0, 4)

  const handleAddToCart = () => {
    addToCart(product, { size: selectedSize, color: selectedColor }, quantity)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square relative">
            <Image
              src={product.images[0] || '/placeholder.jpg'}
              alt={product.name}
              fill
              className="object-cover rounded-lg"
            />
          </div>
          {/* Thumbnails if multiple images */}
        </div>

        {/* Details */}
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-2xl font-semibold">${product.price}</p>
          <p className="text-gray-600">{product.description}</p>

          {/* Variants */}
          <div>
            <h3 className="font-semibold mb-2">Size</h3>
            <div className="flex gap-2">
              {product.variants.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 border rounded ${selectedSize === size ? 'bg-black text-white' : 'border-gray-300'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Color</h3>
            <div className="flex gap-2">
              {product.variants.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 border rounded ${selectedColor === color ? 'bg-black text-white' : 'border-gray-300'}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Quantity</h3>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-20 p-2 border border-gray-300 rounded"
            />
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800"
          >
            Add to Cart
          </button>

          <button className="w-full bg-white text-black py-3 rounded-lg font-semibold border border-black hover:bg-gray-50">
            Buy Now
          </button>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-8">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}