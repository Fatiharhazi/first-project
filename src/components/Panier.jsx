import { useSelector } from 'react-redux';
import Produit from './Produit';
import './Accueil.css'
function Panier() {
  const produitsPanier=useSelector((state)=>state.Panier.produits)
  return (
    <div className='tous-produits'>
      {
        produitsPanier.map((p)=><Produit  key={p.id} p={p}  />)
      }
    </div>
  )
}

export default Panier
