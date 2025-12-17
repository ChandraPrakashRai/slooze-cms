import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useProducts, addProduct, updateProduct } from '../services/api'
import clsx from 'clsx'

function ProductForm({ onSubmit, initial }) {
  const [name, setName] = useState(initial?.name || '')
  const [category, setCategory] = useState(initial?.category || 'General')
  const [stock, setStock] = useState(initial?.stock ?? 0)
  const [reorderLevel, setReorderLevel] = useState(initial?.reorderLevel ?? 10)
  const [price, setPrice] = useState(initial?.price ?? 0)

  useEffect(() => {
    setName(initial?.name || '')
    setCategory(initial?.category || 'General')
    setStock(initial?.stock ?? 0)
    setReorderLevel(initial?.reorderLevel ?? 10)
    setPrice(initial?.price ?? 0)
  }, [initial])

  return (
    <form
      className="form-grid"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit({ name, category, stock: Number(stock), reorderLevel: Number(reorderLevel), price: Number(price) })
      }}
    >
      <div className="form-field">
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className="form-field">
        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>General</option>
          <option>Metals</option>
          <option>Grains</option>
          <option>Energy</option>
          <option>Livestock</option>
        </select>
      </div>
      <div className="form-field">
        <label>Stock</label>
        <input type="number" min="0" value={stock} onChange={(e) => setStock(e.target.value)} required />
      </div>
      <div className="form-field">
        <label>Reorder Level</label>
        <input type="number" min="0" value={reorderLevel} onChange={(e) => setReorderLevel(e.target.value)} required />
      </div>
      <div className="form-field">
        <label>Price</label>
        <input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
      </div>
      <button className="btn primary" type="submit">
        Save
      </button>
    </form>
  )
}

export default function Products() {
  const { products, refresh } = useProducts()
  const { role } = useAuth()
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState(null)
  const [showAdd, setShowAdd] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )
  }, [products, query])

  const canEdit = role === 'Manager' || role === 'StoreKeeper'

  return (
    <div className="stack">
      <h1>Products</h1>
      <div className="toolbar">
        <input
          className="search"
          placeholder="Search by name or category"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className={clsx('btn', !canEdit && 'disabled')} disabled={!canEdit} onClick={() => setShowAdd(true)}>
          Add Product
        </button>
      </div>

      {showAdd && (
        <div className="card">
          <h3>Add Product</h3>
          <ProductForm
            onSubmit={async (values) => {
              await addProduct(values)
              await refresh()
              setShowAdd(false)
            }}
          />
        </div>
      )}

      {editing && (
        <div className="card">
          <h3>Edit Product</h3>
          <ProductForm
            initial={editing}
            onSubmit={async (values) => {
              await updateProduct(editing.id, values)
              await refresh()
              setEditing(null)
            }}
          />
        </div>
      )}

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Reorder</th>
              <th>Price</th>
              <th>Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td className={clsx(p.stock <= p.reorderLevel && 'text-warn')}>{p.stock}</td>
                <td>{p.reorderLevel}</td>
                <td>${p.price.toFixed(2)}</td>
                <td>{new Date(p.updatedAt).toLocaleString()}</td>
                <td>
                  <button
                    className={clsx('btn small', !canEdit && 'disabled')}
                    disabled={!canEdit}
                    onClick={() => setEditing(p)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
