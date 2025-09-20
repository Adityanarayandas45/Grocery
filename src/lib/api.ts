
import axios from 'axios'
import { Item } from '../types'

export const api = axios.create({
  baseURL: '/api'
})

export const fetchItems = async (): Promise<Item[]> => {
  const { data } = await api.get<Item[]>('/items')
  return data
}
