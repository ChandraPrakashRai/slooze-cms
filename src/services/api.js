import { useEffect, useState } from 'react'
import { getSession } from './auth'

const dbKey = 'slooze.products'

const seedProducts = [
  { id: 'p1', name: 'Wheat', category: 'Grains', stock: 120, reorderLevel: 50, price: 3.2, updatedAt: new Date().toISOString() },
  { id: 'p2', name: 'Crude Oil', category: 'Energy', stock: 40, reorderLevel: 60, price: 78.5, updatedAt: new Date().toISOString() },
  { id: 'p3', name: 'Copper', category: 'Metals', stock: 75, reorderLevel: 30, price: 4.1, updatedAt: new Date().toISOString() },
  { id: 'p4', name: 'Live Cattle', category: 'Livestock', stock: 15, reorderLevel: 20, price: 120.0, updatedAt: new Date().toISOString() },
  { id: 'p5', name: 'Corn', category: 'Grains', stock: 200, reorderLevel: 80, price: 2.9, updatedAt: new Date().toISOString() }
]

function readDb() {
  const raw = localStorage.getItem(dbKey)
  if (!raw) {
    localStorage.setItem(dbKey, JSON.stringify(seedProducts))
    return seedProducts
  }
  try {
    return JSON.parse(raw)
  } catch {
    localStorage.setItem(dbKey, JSON.stringify(seedProducts))
    return seedProducts
  }
}

function writeDb(items) {
  localStorage.setItem(dbKey, JSON.stringify(items))
}

export function useProducts() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    setProducts(readDb())
  }, [])

  const refresh = async () => {
    setProducts(readDb())
  }

  return { products, refresh }
}

function requireAuth() {
  const sess = getSession()
  if (!sess?.token) {
    const err = new Error('Unauthorized')
    err.status = 401
    throw err
  }
}

export async function addProduct(values) {
  requireAuth()
  const items = readDb()
  const id = 'p' + Math.random().toString(36).slice(2, 8)
  const now = new Date().toISOString()
  items.push({ id, updatedAt: now, ...values })
  writeDb(items)
  await new Promise((r) => setTimeout(r, 300))
  return { id }
}

export async function updateProduct(id, values) {
  requireAuth()
  const items = readDb()
  const idx = items.findIndex((x) => x.id === id)
  if (idx === -1) throw new Error('Product not found')
  items[idx] = { ...items[idx], ...values, updatedAt: new Date().toISOString() }
  writeDb(items)
  await new Promise((r) => setTimeout(r, 300))
  return { id }
}
