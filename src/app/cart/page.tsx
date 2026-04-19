'use client'

import { useCart } from '@/lib/cart'
import Image from 'next/image'
import Link from 'next/link'

export default function CartPage() {
  const { cart, removeFromCart } = useCart()
  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-600 mb-4">Your cart is empty</p>
          <Link href="/products" className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {cart.map((item, index) => (
            <div key={index} className="flex items-center space-x-4 border-b pb-4">
              <div className="w-20 h-20 relative">
                <Image
                  src={item.product.images[0] || '/placeholder.jpg'}
                  alt={item.product.name}
                  fill
                  className="object-cover rounded"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{item.product.name}</h3>
                <p className="text-gray-600">${item.product.price}</p>
                <p className="text-sm text-gray-500">Size: {item.variant.size}, Color: {item.variant.color}</p>
                <p className="text-sm">Quantity: {item.quantity}</p>
              </div>
              <button
                onClick={() => removeFromCart(item.product.id, item.variant)}
                className="text-red-600 hover:text-red-800"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="flex justify-between items-center">
            <p className="text-2xl font-bold">Total: ${total.toFixed(2)}</p>
            <Link href="/checkout" className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800">
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}