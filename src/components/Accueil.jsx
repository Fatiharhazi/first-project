import React from 'react'
import { useSelector } from 'react-redux'
import Produit from './Produit';
import './Accueil.css'
function Accueil() {
    const tousProduits=useSelector((state)=>state.produits.produits)
  return (<main className='tous-produits'>
    {
        tousProduits.map((p)=><Produit id={p.id} p={p} />)
    }
  </main>
    
  )
}

export default Accueil