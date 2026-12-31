import { useSelector } from 'react-redux';
import Produit from './Produit';
import '../styles/Accueil.css';
import Commande from './Commande';

function Panier() {
  const produitsPanier=useSelector((state)=>state.panier.produits)
  return (
    <div className='tous-produits'>
      <Commande/>
      {produitsPanier.lenght===0?<h1>not yet</h1>:
        produitsPanier.map((p)=><Produit  key={p.id} p={p}  />)
      }
      
    </div>
  )
}

export default Panier
