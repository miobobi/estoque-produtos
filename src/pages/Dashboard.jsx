import React, {useEffect, useState} from 'react'
import api from '../api'
import CardStat from '../components/CardStat'

export default function Dashboard(){
  const [products, setProducts] = useState([])
  useEffect(()=>{ api.get('/products').then(r=>setProducts(r.data)).catch(()=>{}) },[])

  const totalProducts = products.length
  const totalStock = products.reduce((s,p)=>s+(p.stock||0),0)
  const categories = [...new Set(products.map(p=>p.category))].length

  return (
    <div>
      <div className='d-flex justify-content-between align-items-center mb-4'>
        <div>
          <h2>Dashboard</h2>
          <p className='text-muted'>Visão geral do estoque e produtos</p>
        </div>
      </div>

      <div className='row g-3 mb-4'>
        <div className='col-sm-4'><CardStat title='Produtos cadastrados' value={totalProducts} /></div>
        <div className='col-sm-4'><CardStat title='Categorias' value={categories} /></div>
        <div className='col-sm-4'><CardStat title='Total em estoque' value={totalStock} /></div>
      </div>

    </div>
  )
}
