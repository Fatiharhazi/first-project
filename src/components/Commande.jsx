import React, { useState } from 'react';
import './Accueil.css';
import { FaUser, FaPhone, FaLocationDot, FaBagShopping } from 'react-icons/fa6';
function Commande() {
    const [info,setInfo]=useState({
        nomcomplet:"fatiha rhazi",
        phone:'0987654323',
        ville:'casa',
        adress:'hay el matar'
    });
    const { nomcomplet,phone,ville,adress}=info;
    const onChange=(e)=>{
        if(e.target.name===''){
            alert("les champs est obligatoire👀 ")

        }else{
            setInfo({...info,[e.target.name]:e.target.value})
        }
    }
  return (
 <form method='post'  className='commonde'>
    <h2>les informations de client</h2>
    <div>
        <div className='icons'> 
            <input onChange={(e)=>onChange(e)}  value={nomcomplet} type='text' name='nomcomplet' placeholder='nom complet' />
            <span className='icon'><FaUser></FaUser> </span>
            </div>

       <div className='icons'>

        <input onChange={(e)=>onChange(e)}  value={phone} type='text' name='phone'  placeholder='phone' />
          <span className='icon'> <FaPhone></FaPhone>  </span>
       </div>
        
    </div>
    <div>
        <div className='icons'>
            
            <input onChange={(e)=>onChange(e)}  value={ville} type='text' name='ville' placeholder='votre ville' />
            <span className='icon'><FaLocationDot></FaLocationDot> </span>
            </div>
        <div className='icons'>
            <input onChange={(e)=>onChange(e)}  value={adress} type='text' name='adress' placeholder='adresse complet' />
             <span className='icon'><FaLocationDot></FaLocationDot> </span>
        </div>
        
    </div>
    <button className='btn'>demander <FaBagShopping></FaBagShopping></button>
 </form>
  )
}

export default Commande;
