import React from 'react'
import{ajouterPanier} from '../Redux/SlicePanier';
import { useDispatch } from 'react-redux';
function ButtonAjouter({p}) {
    const dispatch=useDispatch();
  return (
    <button onClick={dispatch(ajouterPanier(p))}>Ajouter</button>
  )
}

export default ButtonAjouter;
