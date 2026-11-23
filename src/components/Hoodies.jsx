import React from 'react'
import { useSelector } from 'react-redux';
import Produit from './Produit'
function Hoodies() {
  const Hoodies = useSelector((state) => state.produits.produits).filter((state) => state.nom === 'hoodie');
  return (
    <div>
      <h2>Hoodies</h2>
      {Hoodies.map((ho) => {
        return <Produit id={ho.id} p={ho} />
      })

      }
    </div>
  )
}

export default Hoodies