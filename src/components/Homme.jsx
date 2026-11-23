import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useDispatch, useSelector } from 'react-redux';
import Produit from './Produit';
export default function Homme() {
    const produitHomme= useSelector((state) => state.produits);
    const produitHommeFiltered = produitHomme.filter((p) => p.genre === 'homme');
    return (
        <div >
            <h2>Produits pour les hommes</h2>
            {produitHommeFiltered.map((p) => (<Produit key={p.id} p={p} />))}
        </div>
    )
}
