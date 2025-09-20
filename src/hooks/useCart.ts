
'use client'
import { useEffect, useMemo, useState } from 'react'
import { Item } from '../types'

type CartItem = Item & { qty: number }

type UndoAction = {
  type: 'add' | 'remove'
  item: CartItem
}

const CART_KEY = 'grocery_cart_v1'
const UNDO_KEY = 'grocery_undo_v1'
const COUPON_KEY = 'grocery_coupon_v1'

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([])
  const [undoStack, setUndoStack] = useState<UndoAction[]>([])
  const [coupon, setCoupon] = useState<string | null>(null)

  useEffect(() => {
    const raw = localStorage.getItem(CART_KEY)
    if (raw) setItems(JSON.parse(raw))
    const rawUndo = localStorage.getItem(UNDO_KEY)
    if (rawUndo) setUndoStack(JSON.parse(rawUndo))
    const rawCoupon = localStorage.getItem(COUPON_KEY)
    if (rawCoupon) setCoupon(rawCoupon)
  }, [])

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items))
  }, [items])

  useEffect(() => {
    localStorage.setItem(UNDO_KEY, JSON.stringify(undoStack))
  }, [undoStack])

  useEffect(() => {
    if (coupon) localStorage.setItem(COUPON_KEY, coupon)
    else localStorage.removeItem(COUPON_KEY)
  }, [coupon])

  function addToCart(item: Item) {
    setItems(prev => {
      const found = prev.find(p => p.id === item.id)
      let next: CartItem[]
      if (found) {
        next = prev.map(p => p.id === item.id ? { ...p, qty: p.qty + 1 } : p)
      } else {
        next = [...prev, { ...item, qty: 1 }]
      }
   
      setUndoStack(u => [...u, { type: 'add', item: { ...item, qty: 1 } }])
      return next
    })
  }

  function removeFromCart(itemId: string) {
    setItems(prev => {
      const found = prev.find(p => p.id === itemId)
      if (!found) return prev
 
      setUndoStack(u => [...u, { type: 'remove', item: found }])

      if (found.qty > 1) {
        return prev.map(p => p.id === itemId ? { ...p, qty: p.qty - 1 } : p)
      } else {
        return prev.filter(p => p.id !== itemId)
      }
    })
  }

  function deleteItemCompletely(itemId: string) {
    setItems(prev => {
      const found = prev.find(p => p.id === itemId)
      if (!found) return prev
      setUndoStack(u => [...u, { type: 'remove', item: found }])
      return prev.filter(p => p.id !== itemId)
    })
  }

  function clearCart() {
    setItems([])
  }

  function undoLast() {
    setUndoStack(prev => {
      const last = prev[prev.length - 1]
      if (!last) return prev
      if (last.type === 'add') {
      
        setItems(curr => {
          const f = curr.find(i => i.id === last.item.id)
          if (!f) return curr
          if (f.qty > 1) return curr.map(i => i.id === f.id ? { ...i, qty: i.qty - 1 } : i)
          return curr.filter(i => i.id !== f.id)
        })
      } else if (last.type === 'remove') {
        
        setItems(curr => {
          const exists = curr.find(i => i.id === last.item.id)
          if (exists) {
            return curr.map(i => i.id === last.item.id ? { ...i, qty: i.qty + last.item.qty } : i)
          }
          return [...curr, last.item]
        })
      }
      return prev.slice(0, -1)
    })
  }

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.price * i.qty, 0), [items])

  
  const discountPercent = useMemo(() => {
    if (subtotal >= 100) return 15
    if (subtotal >= 50) return 10
    return 0
  }, [subtotal])

  
  function applyCoupon(code: string) {
    const normalized = code.trim().toUpperCase()
    if (normalized === 'SAVE10') {
      if (subtotal >= 30) {
        setCoupon(normalized)
        return { ok: true, message: 'Coupon applied: 10% extra discount' }
      } else {
        return { ok: false, message: 'Subtotal must be at least ₹30 for this coupon' }
      }
    }
    if (normalized === 'WELCOME5') {
      setCoupon(normalized)
      return { ok: true, message: 'Coupon applied: flat 5% extra' }
    }
    return { ok: false, message: 'Invalid coupon' }
  }

  function removeCoupon() {
    setCoupon(null)
  }

  const couponPercent = useMemo(() => {
    if (!coupon) return 0
    if (coupon === 'SAVE10') return 10
    if (coupon === 'WELCOME5') return 5
    return 0
  }, [coupon])

  const discountAmount = useMemo(() => (subtotal * discountPercent) / 100, [subtotal, discountPercent])
  const couponAmount = useMemo(() => (subtotal * couponPercent) / 100, [subtotal, couponPercent])
  const total = useMemo(() => Math.max(0, subtotal - discountAmount - couponAmount), [subtotal, discountAmount, couponAmount])

  return {
    items,
    addToCart,
    removeFromCart,
    deleteItemCompletely,
    clearCart,
    undoLast,
    undoStack,
    subtotal,
    discountPercent,
    discountAmount,
    coupon,
    applyCoupon,
    removeCoupon,
    couponAmount,
    total
  }
}
