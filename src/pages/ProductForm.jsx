import React, {useEffect, useState} from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api'

export default function ProductForm(){
  const {id} = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({name:'', price:'', category:'', stock:''})
  const [errors, setErrors] = useState({})

  useEffect(()=>{
    if(!id) return
    setLoading(true)
    api.get(`/products/${id}`).then(r=>{
      setForm({ name:r.data.name||'', price:r.data.price||'', category:r.data.category||'', stock:r.data.stock||'' })
    }).catch(()=>alert('Erro ao carregar produto')).finally(()=>setLoading(false))
  },[id])

  const validate = ()=>{
    const e = {}
    if(!form.name || form.name.trim().length<2) e.name = 'Nome obrigatório (min 2 caracteres)'
    if(form.price === '' || isNaN(Number(form.price)) || Number(form.price) < 0) e.price = 'Preço inválido'
    if(form.stock === '' || isNaN(Number(form.stock)) || Number(form.stock) < 0) e.stock = 'Estoque inválido'
    setErrors(e)
    return Object.keys(e).length===0
  }

  const handleChange = (e)=> setForm(prev=>({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (ev)=>{
    ev.preventDefault()
    if(!validate()) return
    const payload = { name: form.name, price: parseFloat(form.price), category: form.category, stock: parseInt(form.stock,10) }
    try{
      if(id) await api.put(`/products/${id}`, payload)
      else await api.post('/products', payload)
      navigate('/products')
    }catch(e){ alert('Erro ao salvar') }
  }

  return (
    <div style={{maxWidth:700}}>
      <h2>{id? 'Editar Produto' : 'Novo Produto'}</h2>
      {loading ? <div>Carregando...</div> : (
        <form onSubmit={handleSubmit}>
          <div className='mb-3'>
            <label className='form-label'>Nome</label>
            <input className={'form-control '+(errors.name?'is-invalid':'')} name='name' value={form.name} onChange={handleChange} />
            {errors.name && <div className='invalid-feedback'>{errors.name}</div>}
          </div>

          <div className='row'>
            <div className='col-md-6 mb-3'>
              <label className='form-label'>Preço (R$)</label>
              <input type='number' step='0.01' className={'form-control '+(errors.price?'is-invalid':'')} name='price' value={form.price} onChange={handleChange} />
              {errors.price && <div className='invalid-feedback'>{errors.price}</div>}
            </div>
            <div className='col-md-6 mb-3'>
              <label className='form-label'>Estoque</label>
              <input type='number' className={'form-control '+(errors.stock?'is-invalid':'')} name='stock' value={form.stock} onChange={handleChange} />
              {errors.stock && <div className='invalid-feedback'>{errors.stock}</div>}
            </div>
          </div>

          <div className='mb-3'>
            <label className='form-label'>Categoria</label>
            <input className='form-control' name='category' value={form.category} onChange={handleChange} />
          </div>

          <div className='d-flex gap-2'>
            <button className='btn btn-primary' type='submit'>Salvar</button>
            <button type='button' className='btn btn-secondary' onClick={()=>navigate('/products')}>Cancelar</button>
          </div>
        </form>
      )}
    </div>
  )
}
