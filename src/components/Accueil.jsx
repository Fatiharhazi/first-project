import React from 'react'
import { useSelector } from 'react-redux'
import Produit from './Produit';
import '../styles/Accueil.css'
import Contact from './Contact';
function Accueil() {
    const tousProduits=useSelector((state)=>state.produits.produits)
  return (<>
  <div className='imagTop'>
    
  </div>
  <p>Découvrez notre nouvelle collection de hoodies et t-shirts, 
    conçue pour allier confort et style au quotidien. Des pièces modernes, de qualité premium, pour femmes et hommes qui veulent exprimer leur personnalité avec simplicité.</p>
  <main className='tous-produits'>
    {
        tousProduits.map((p)=><Produit id={p.id} p={p} />)
    }
  </main>
  <h2 style={{textAlign:'center'}}>  Pour vous nous contactons</h2>
  <Contact/>
    <p>
    Chez nous, chaque hoodie et chaque t-shirt est pensé pour vous offrir
    un confort exceptionnel et un style qui vous ressemble. Nous sélectionnons
    des matières de qualité premium, douces et durables, pour que vous puissiez
    porter vos pièces préférées chaque jour, en toute confiance.
   </p>
  </>
    
  )
}



export default Accueil;