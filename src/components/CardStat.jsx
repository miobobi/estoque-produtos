import React from 'react'

export default function CardStat({title, value, children}){
  return (
    <div className='card-stat'>
      <small className='text-muted'>{title}</small>
      <h3 className='mt-2'>{value}</h3>
      <div className='mt-3'>{children}</div>
    </div>
  )
}
