
import type { NextApiRequest, NextApiResponse } from 'next'
import { Item } from '../../types'

const ITEMS: Item[] = [
  { id: '1', name: 'Apple', price: 20, category: 'Fruits', description: 'Fresh red apple' },
  { id: '2', name: 'Banana', price: 10, category: 'Fruits', description: 'Yellow ripe banana' },
  { id: '3', name: 'Carrot', price: 15, category: 'Vegetables', description: 'Crunchy carrot' },
  { id: '4', name: 'Milk (1L)', price: 45, category: 'Dairy', description: 'Full cream milk' },
  { id: '5', name: 'Bread', price: 30, category: 'Bakery', description: 'Whole wheat loaf' },
  { id: '6', name: 'Chips', price: 25, category: 'Snacks', description: 'Crunchy potato chips' },
  { id: '7', name: 'Cheese', price: 120, category: 'Dairy', description: 'Cheddar cheese block' }
]

export default function handler(req: NextApiRequest, res: NextApiResponse<Item[]>) {
  
  res.status(200).json(ITEMS)
}
