import React from 'react'
import '../styles/search.css';

import {useState} from 'react';
import {useSelector, useDispatch} from 'react-redux';
function Search() {
  const [searchTerm, setSearchTerm] = useState('');
  const produits =useSelector((state) => state.produits.produits);
  const filtredProduits = produits.filter((produit) => produit.nom.toLowerCase().includes(searchTerm.toLowerCase()));
  return (
    <div className="search-container">
    <form className="search-form" action="/search" method="get">
     <h1 style={{ color: 'gray',textAlign: 'center' }} name="title">Rechercher</h1> 
     <input type="text" name="search" placeholder="Rechercher..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
    </form>
    <div className="tous-produits-search">
        {
            filtredProduits.length===0?<h2>Not found</h2>:
            filtredProduits.map((p)=>{
                return<div key={p.id} className="produit-info" >
                    <img src={p.image} alt='produit'/>
                    <h3>{p.nom}</h3>
                    <p>{p.description}</p>
                    <p className="produit-price">{p.price.toFixed(2)} MAD</p>
                    <button className="btn">Ajouter +</button>
                </div>
            })
        }
    </div>
    </div>
  )
}

export default Search
