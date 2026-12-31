import { useSelector } from "react-redux";
import{useParams} from 'react-router-dom';
import Commande from "./Commande";
import '../styles/commondeProduit.css'
import {useState } from "react";
import {UserContext} from './Contexte';
function ProduitCommonder() {
    const[Client,setClient]=useState({
        nomcomplet:"fatiha rhazi",
        phone:'0987654323',
        ville:'casa',
        adress:'hay el matar'
    });
    
    const[Sizechoisies,setSizechoisies]=useState([]);
    const [couleursChoisies,setcouleursChoisies]=useState('');
    const[Quantite,setQuantite]=useState(0);
    const { id } = useParams();
    const produits=useSelector((state)=>state.produits.produits).filter((p)=>p.id===Number(id))||[];
    const onChange=(e)=>{
        setQuantite(e.target.value)
    }
  return ( 
    produits.length===0?<h1>NOT FOUND PRODUCT</h1>:produits.map((p)=>
         <div className="container-global" key={p.id}>
        <div className="container-info" key={p.image} >
             <div>
        <h2>{p.nom} </h2>
        <p>{p.price.toFixed(2)} MAD </p>
        <p>{p.description} </p>
        <h6>La couleur prefere</h6>
        <div>
       {
        p.couleur.map((c)=>{
            return<span  className={couleursChoisies.includes(c) ? 'couleur active' : 'couleur'} 
             style={{backgroundColor:c}}
             onClick={(e)=>setcouleursChoisies([...couleursChoisies,c])}
             
             > </span>
        })
       }</div>
       <div key={p.nom}  >

        {
            p.size.map((s)=>{
                return<span  className={Sizechoisies.includes(s) ? 'size active' : 'size'}
                
                     onClick={(e)=>setSizechoisies([...Sizechoisies,s])}
                >{s}
                </span>
            })
        }
       </div>
       <form>
        <label className="quantite">la quantite</label>
        <input type="number"    value={Quantite} name="quantite" onChange={(e)=>onChange(e)} />
       </form>
       </div>
       <UserContext.Provider value={{Client,setClient,Sizechoisies,Quantite,couleursChoisies,produits}}>
        <Commande/>
        </UserContext.Provider>
        </div>
        <div>
           
            <img src={p.image} alt="produit" />
        </div>

    </div>
    )
   
  )
}

export default ProduitCommonder;
