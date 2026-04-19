export interface Product {
  id: string
  name: string
  description: string
  price: number
  images: string[]
  category: string
   stock: number
  variants: {
    sizes: string[]
    colors: string[]
  }
  seller_id: string
  created_at: string
}

export interface Order {
  id: string
  user_id: string
  items: {
    product_id: string
    quantity: number
    variant: {
      size?: string
      color?: string
    }
  }[]
  status: 'pending' | 'received' | 'cancelled'
  total: number
  created_at: string
}

export interface Profile {
  id: string
  user_id: string
  role: 'user' | 'seller' | 'admin'
  name: string
  email: string
}