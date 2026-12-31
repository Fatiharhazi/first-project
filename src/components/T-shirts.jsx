import React from 'react'
import { useSelector} from 'react-redux';
import { useState } from 'react';
import Produit from './Produit';
import '../styles/Accueil.css';
function T_shirts() {
    const T_shirts = useSelector((state) => state.produits.produits).filter((t) => t.nom ==='T-shirt');
  return (<>
     <h2 style={{ color: 'gray', textAlign: 'center'}}>T-shirts</h2>
    <div className='tous-produits'>
        {T_shirts.map((t)=>{
            return<Produit  id={t.id}  p={t} />
        })
        }
    </div>
    </>
  )
}

export default T_shirts