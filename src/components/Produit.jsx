import React from 'react';
import {  Link } from 'react-router-dom';
import '../styles/produits.css';
import ButtonAjouter from './ButtonAjouter';
export default function Produit({p}) {
  return (
    
    <article className="produit-card">
      <Link to={`/produitCommonder/${p.id}`}>
      {p.image && (
        <img
          className="produit-image"
          src={`/${p.image.replace(/^public\//, '')}`}
          alt={p.nom}
        />
      )}
      </Link>
      <div className="produit-info">
        <h3>{p.nom}</h3>
        <p className="produit-price">{p.price.toFixed(2)} MAD</p>
     <ButtonAjouter p={p} />
      </div>
    </article>

  );
}
