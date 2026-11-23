import React from 'react'

export default function Produit({p}) {
  return (
      <div key={p.id}>
          <h3>{p.nom}</h3>
          <p>{p.description}</p>
          <p>${p.price.toFixed(2)}MAD</p>
      </div>
  )
}
