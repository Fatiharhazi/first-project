import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useDispatch, useSelector } from 'react-redux';
import Produit from './Produit';
export default function Femme() {
    const produitFemme=useSelector((state)=>state.produits);
    const produitFemmeFiltered = produitFemme.filter((p) => p.genre === 'femme');
  return (
    <div >
      <h2>Produits pour les femmes</h2>
      {produitFemmeFiltered.map((p) => (<Produit key={p.id} p={p} />))}
    </div>
  )
}
