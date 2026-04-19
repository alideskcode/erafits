import { Product } from './types'

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Classic White Shirt',
    description: 'A timeless white shirt perfect for any occasion.',
    price: 49.99,
    images: ['/shirt1.jpg'],
    category: 'shirts',
    stock: 50,
    variants: { sizes: ['S', 'M', 'L', 'XL'], colors: ['White', 'Black'] },
    seller_id: 'seller1',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Graphic T-Shirt',
    description: 'Comfortable cotton t-shirt with unique graphics.',
    price: 29.99,
    images: ['/tshirt1.jpg'],
    category: 't-shirts',
    stock: 100,
    variants: { sizes: ['S', 'M', 'L'], colors: ['Black', 'Gray'] },
    seller_id: 'seller1',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Slim Fit Jeans',
    description: 'Modern slim fit jeans for a sleek look.',
    price: 79.99,
    images: ['/jeans1.jpg'],
    category: 'jeans',
    stock: 30,
    variants: { sizes: ['28', '30', '32', '34'], colors: ['Blue', 'Black'] },
    seller_id: 'seller2',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'Hooded Sweatshirt',
    description: 'Cozy hooded sweatshirt for casual wear.',
    price: 59.99,
    images: ['/hoodie1.jpg'],
    category: 'hoodies',
    stock: 25,
    variants: { sizes: ['S', 'M', 'L', 'XL'], colors: ['Gray', 'Navy'] },
    seller_id: 'seller2',
    created_at: '2024-01-01T00:00:00Z'
  }
]

export const categories = ['shirts', 't-shirts', 'jeans', 'hoodies']