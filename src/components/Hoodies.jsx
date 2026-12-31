import React from 'react';
import { useSelector } from 'react-redux';
import Produit from './Produit';
import '../styles/Accueil.css';
function Hoodies() {
  const Hoodies = useSelector((state) => state.produits.produits).filter((state) => state.nom === 'hoodie');
  return (<>
       <h2 style={{ color: 'gray', textAlign: 'center'}}>Hoodies</h2>
     <div className='tous-produits'>
      {Hoodies.map((ho) => {
        return <Produit id={ho.id} p={ho} />
      })

      }
    </div>
    </>
  )
}

export default Hoodies