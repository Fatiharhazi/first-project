import '../styles/produits.css'
import{ajouterPanier} from '../Redux/SlicePanier';
import { useDispatch } from 'react-redux';
function ButtonAjouter({p}) {
    const dispatch=useDispatch();
  return (
    <button  className='btn' onClick={()=>dispatch(ajouterPanier(p))}>Ajouter</button>
  )
}

export default ButtonAjouter;
