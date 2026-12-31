
import '../styles/commonde.css';

import { ajouteCommande } from '../Redux/SliceCommands';
import { useContext, useState } from 'react';
import { UserContext } from './Contexte';
import { FaUser, FaPhone, FaLocationDot, FaBagShopping } from 'react-icons/fa6';
import { useDispatch } from 'react-redux';
function Commande() {
  const [envoyer,setEnvoyer]=useState(false);
    const dispatch=useDispatch();
    const {Client,setClient,Sizechoisies,Quantite,couleursChoisies,produits}=useContext(UserContext);
    const {nomcomplet,phone,ville,adress} = Client;
    const onChange = (e) => {
      setClient({ ...Client, [e.target.name]: e.target.value });
};
  return (
 <form method='post'  className='commonde'  onSubmit={(e) => e.preventDefault()} >
    <h2>les informations de client</h2>
    <div>
        <div className='icons'> 
            <input onChange={(e)=>onChange(e)}  value={nomcomplet} type='text' name='nomcomplet' placeholder='nom complet' />
            <span className='icon'><FaUser></FaUser> </span>
            </div>

       <div className='icons'>

        <input onChange={(e)=>onChange(e)}  value={phone} 
        type='text' name='phone'  placeholder='phone' />
          <span className='icon'> <FaPhone></FaPhone>  </span>
       </div>
        
    </div>
    <div>
        <div className='icons'>
            
            <input onChange={(e)=>onChange(e)}  value={ville}
             type='text' name='ville' placeholder='votre ville' />
            <span className='icon'><FaLocationDot></FaLocationDot> </span>
            </div>
        <div className='icons'>
            <input onChange={(e)=>onChange(e)}  value={adress}
             type='text' name='adress' placeholder='adresse complet' />
             <span className='icon'><FaLocationDot></FaLocationDot> </span>
        </div>
        
    </div>
   <button
  className='btn1'
  type='button'
  onClick={() =>{
 dispatch(ajouteCommande({
    Client,
    Sizechoisies,
    Quantite,
    couleursChoisies,
    produits
  }));setEnvoyer(true)
  }}
>{envoyer ? 'Commande envoyée ✓' : 'Commander'}
<span><FaBagShopping></FaBagShopping></span></button>
 </form>
  )
}

export default Commande;
