import { createSlice } from "@reduxjs/toolkit";

const initialState={
    produits:[{
         id: 40,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/img18.jpg'
    }]
};
const slicePanier=createSlice({
    name:'slicePanier',
    initialState,
    reducers:{
        ajouterPanier:(state,action)=>{
            state.produits.push(action.payload)
        },
        supprimerPanier:(state,action)=>{
            state.produits=state.produits.filter((p)=>p.id!==action.id)
        }
    }
});
export{slicePanier};
export const {ajouterPanier,supprimerPanier}=slicePanier.actions;