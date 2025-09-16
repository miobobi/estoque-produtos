import React, {useEffect, useState, useMemo} from 'react'
import api from '../api'
import { Link } from 'react-router-dom'

export default function Products(){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const perPage = 6

  const fetchProducts = async ()=>{
    try{ setLoading(true); const res = await api.get('/products'); setProducts(res.data) }
    catch(e){ alert('Erro ao carregar produtos') }
    finally{ setLoading(false) }
  }

  useEffect(()=>{ fetchProducts() },[])

  const filtered = useMemo(()=>{
    const q = query.toLowerCase().trim()
    return products.filter(p => !q || p.name.toLowerCase().includes(q) || (p.category||'').toLowerCase().includes(q))
  },[products,query])

  const pages = Math.max(1, Math.ceil(filtered.length / perPage))
  const paginated = filtered.slice((page-1)*perPage, page*perPage)

  const handleDelete = async (id)=>{
    if(!confirm('Deseja excluir?')) return
    try{ await api.delete(`/products/${id}`); setProducts(prev=>prev.filter(p=>p.id!==id)) }
    catch(e){ alert('Erro ao excluir') }
  }

  return (
    <div>
      <div className='d-flex justify-content-between align-items-center mb-3'>
        <h2>Produtos</h2>
        <Link to='/products/new' className='btn btn-primary'>Novo produto</Link>
      </div>

      <div className='mb-3 d-flex gap-2'>
        <input className='form-control' placeholder='Buscar por nome ou categoria' value={query} onChange={e=>{ setQuery(e.target.value); setPage(1) }} />
      </div>

      {loading ? <div>Carregando...</div> : (
        <div className='table-responsive card-stat p-3'>
          <table className='table table-hover'>
            <thead>
              <tr><th>ID</th><th>Nome</th><th>Preço (R$)</th><th>Categoria</th><th>Estoque</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {paginated.map(p=> (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{Number(p.price).toFixed(2)}</td>
                  <td>{p.category}</td>
                  <td>{p.stock}</td>
                  <td className='table-actions'>
                    <Link className='btn btn-sm btn-outline-warning me-1' to={`/products/edit/${p.id}`}>Editar</Link>
                    <button className='btn btn-sm btn-outline-danger' onClick={()=>handleDelete(p.id)}>Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className='d-flex justify-content-between align-items-center mt-3'>
            <div className='text-muted'>Mostrando {filtered.length} resultados</div>
            <div>
              <button className='btn btn-sm btn-light me-1' onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>Anterior</button>
              <span className='mx-2'>Página {page} / {pages}</span>
              <button className='btn btn-sm btn-light ms-1' onClick={()=>setPage(p=>Math.min(pages,p+1))} disabled={page===pages}>Próxima</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
