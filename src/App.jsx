import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import GuardedRoute from './components/GuardedRoute'
import { useAuth } from './context/AuthContext'

export default function App() {
  const { isAuthenticated } = useAuth()

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/" replace /> : <Login />}
      />

      <Route path="/" element={<Layout />}>
        <Route
          index
          element={
            <GuardedRoute roles={['Manager']}>
              <Dashboard />
            </GuardedRoute>
          }
        />
        <Route
          path="products"
          element={
            <GuardedRoute roles={['Manager', 'StoreKeeper']}>
              <Products />
            </GuardedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
