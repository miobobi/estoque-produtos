import React from 'react'
import { NavLink } from 'react-router-dom'
import { FiHome, FiBox, FiBarChart2 } from 'react-icons/fi'

export default function Sidebar() {
  return (
    <div className="p-3">
      <h4 className="text-white">Painel</h4>
      <nav className="mt-4">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
          <FiHome />&nbsp;Dashboard
        </NavLink>
        <NavLink to="/products" className={({ isActive }) => isActive ? 'active' : ''}>
          <FiBox />&nbsp;Produtos
        </NavLink>
        <NavLink to="/reports" className={({ isActive }) => isActive ? 'active' : ''}>
          <FiBarChart2 />&nbsp;Relatórios
        </NavLink>
      </nav>
    </div>
  )
}
