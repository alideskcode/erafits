import { createContext, useContext, useState, ReactNode } from 'react'
import { Product } from './types'

interface CartItem {
  product: Product
  quantity: number
  variant: { size: string; color: string }
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (product: Product, options: { size: string; color: string }, quantity: number) => void
  removeFromCart: (productId: string, variant: { size?: string; color?: string }) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([])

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

  const clearCart = () => setCart([])

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
