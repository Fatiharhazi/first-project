import React from 'react'
import { useSelector } from 'react-redux'
import Produit from './Produit';
import '../styles/Accueil.css'
function Soldes() {
    const soldes = useSelector((state) => state.produits.produits).filter((s) => s.soldes===true)
  return (
    <>
        <h2 style={{color:"gray",textAlign:"center"}}>Soldes</h2>
    <div className='tous-produits'>
      
        {
            soldes.map((p)=>{
                return<Produit id={p.id} p={p} />
            })
        }
    </div>
    </>
  )
}

export default Soldes;