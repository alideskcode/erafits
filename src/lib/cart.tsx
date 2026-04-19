'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Product } from './types'

export interface CartItem {
  product: Product
  quantity: number
  variant: { size: string; color: string }
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (product: Product, options: { size: string; color: string }, quantity: number) => void
  removeFromCart: (productId: string, variant: { size?: string; color?: string }) => void
  updateQuantity: (productId: string, variant: { size: string; color: string }, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
  getCartCount: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('erafits_cart')
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart))
      } catch {
        localStorage.removeItem('erafits_cart')
      }
    }
    setIsLoaded(true)
  }, [])

  // Save cart to localStorage on change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('erafits_cart', JSON.stringify(cart))
    }
  }, [cart, isLoaded])

  const addToCart = (product: Product, options: { size: string; color: string }, quantity: number) => {
    const item: CartItem = { product, quantity, variant: options }
    setCart(prev => {
      const existing = prev.find(i => i.product.id === item.product.id && JSON.stringify(i.variant) === JSON.stringify(item.variant))
      if (existing) {
        return prev.map(i => i === existing ? { ...i, quantity: i.quantity + item.quantity } : i)
      }
      return [...prev, item]
    })
  }

  const removeFromCart = (productId: string, variant: { size?: string; color?: string }) => {
    setCart(prev => prev.filter(i => !(i.product.id === productId && JSON.stringify(i.variant) === JSON.stringify(variant))))
  }

  const updateQuantity = (productId: string, variant: { size: string; color: string }, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variant)
      return
    }
    setCart(prev => prev.map(item => {
      if (item.product.id === productId && JSON.stringify(item.variant) === JSON.stringify(variant)) {
        return { ...item, quantity }
      }
      return item
    }))
  }

  const clearCart = () => setCart([])

  const getCartTotal = () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  const getCartCount = () => cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartCount }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
