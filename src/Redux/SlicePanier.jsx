import { createSlice } from "@reduxjs/toolkit";

const initialState={
    produits:{}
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