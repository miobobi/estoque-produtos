import React, { useEffect, useState } from 'react'
import api from '../api'
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts'

const COLORS = ['#4f46e5', '#22c55e', '#f97316', '#ef4444', '#0ea5e9']

export default function Reports() {
  const [products, setProducts] = useState([])
  useEffect(() => { api.get('/products').then(r => setProducts(r.data)) }, [])

  const byCategory = Object.values(products.reduce((acc, p) => {
    const c = p.category || 'Outros'
    if (!acc[c]) acc[c] = { category: c, count: 0, stock: 0 }
    acc[c].count += 1
    acc[c].stock += (p.stock || 0)
    return acc
  }, {}))

  return (
    <div>
      <h2>Relatórios</h2>
      <p className="text-muted">Resumo visual dos produtos</p>
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card p-3">
            <h5>Produtos por categoria</h5>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie dataKey="count" data={byCategory} nameKey="category" cx="50%" cy="50%" outerRadius={100} label>
                  {byCategory.map((_, i) => (<Cell key={i} fill={COLORS[i % COLORS.length]} />))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card p-3">
            <h5>Estoque total por categoria</h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={byCategory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="stock" fill="#4f46e5" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
