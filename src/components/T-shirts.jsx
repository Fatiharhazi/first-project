import React from 'react'
import { useSelector} from 'react-redux';
import { useState } from 'react';
import Produit from './Produit'
function T_shirts() {
    const T_shirts = useSelector((state) => state.produits.produits).filter((t) => t.nom ==='T-shirt');
  return (
    <div>
        <h2> T-shirts</h2>
        {T_shirts.map((t)=>{
            return<Produit  id={t.id}  p={t} />
        })
        }
    </div>
  )
}

export default T_shirts