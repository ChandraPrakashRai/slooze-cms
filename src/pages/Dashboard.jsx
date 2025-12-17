import { useMemo } from 'react'
import { useProducts } from '../services/api'

export default function Dashboard() {
  const { products } = useProducts()

  const stats = useMemo(() => {
    const total = products.length
    const lowStock = products.filter(p => p.stock <= p.reorderLevel).length
    const categories = Array.from(products.reduce((set, p) => set.add(p.category), new Set()))
    const categoryCounts = categories.map(c => ({
      category: c,
      count: products.filter(p => p.category === c).length
    }))
    const recent = [...products].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 5)
    return { total, lowStock, categories: categoryCounts, recent }
  }, [products])

  return (
    <div className="stack">
      <h1>Manager Dashboard</h1>
      <div className="grid">
        <div className="card">
          <h3>Total Products</h3>
          <div className="stat">{stats.total}</div>
        </div>
        <div className="card">
          <h3>Low Stock Items</h3>
          <div className="stat">{stats.lowStock}</div>
        </div>
        <div className="card">
          <h3>Categories</h3>
          <ul className="chips">
            {stats.categories.map(c => (
              <li key={c.category} className="chip">
                {c.category}: {c.count}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="card">
        <h3>Recent Updates</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {stats.recent.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{p.stock}</td>
                <td>{new Date(p.updatedAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
