import React from 'react';
import './produits.css';
import ButtonAjouter from './ButtonAjouter';
export default function Produit({p}) {
  return (
    <article className="produit-card">
      {p.image && (
        <img
          className="produit-image"
          src={`/${p.image.replace(/^public\//, '')}`}
          alt={p.nom}
        />
      )}
      <div className="produit-info">
        <h3>{p.nom}</h3>
        <p>{p.description}</p>
        <p className="produit-price">{p.price.toFixed(2)} MAD</p>
     <ButtonAjouter p={p} />
      </div>
    </article>
  );
}
