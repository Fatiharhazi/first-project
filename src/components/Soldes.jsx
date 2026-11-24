import React from 'react'
import { useSelector } from 'react-redux'
import Produit from './Produit';
import './Soldes.css'
function Soldes() {
    const soldes = useSelector((state) => state.produits.produits).filter((s) => s.soldes===true)
  return (
    <div className='container-solde'>
          <h2>Soldes</h2>
        {
            soldes.map((p)=>{
                return<Produit id={p.id} p={p} />
            })
        }
    </div>
  )
}

export default Soldes