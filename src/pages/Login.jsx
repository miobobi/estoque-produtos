import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ user: '', pass: '' })
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.user === 'admin' && form.pass === '123') {
      localStorage.setItem('isLoggedIn', 'true')
      navigate('/')
    } else {
      setError('Usuário ou senha inválidos. Use admin / 123')
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <div className="card p-4 shadow" style={{ minWidth: 320 }}>
        <h3 className="mb-3">Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Usuário"
              value={form.user}
              onChange={e => setForm({ ...form, user: e.target.value })}
            />
          </div>
          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Senha"
              value={form.pass}
              onChange={e => setForm({ ...form, pass: e.target.value })}
            />
          </div>
          {error && <div className="alert alert-danger py-1">{error}</div>}
          <button className="btn btn-primary w-100">Entrar</button>
        </form>
      </div>
    </div>
  )
}
