import { useSelector } from 'react-redux';
import Produit from './Produit';
import './Accueil.css'
function Panier() {
  const produitsPanier=useSelector((state)=>state.panier.produits)
  return (
    <div className='tous-produits'>
      {produitsPanier.lenght===0?<h1>not found produit</h1>:
        produitsPanier.map((p)=><Produit  key={p.id} p={p}  />)
      }
    </div>
  )
}

export default Panier
