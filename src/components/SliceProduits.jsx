import { createSlice } from "@reduxjs/toolkit";
const initialState={
    produits:{
        name:'fatiha'
    }
}

export const SliceProduits=createSlice({
    name:'SliceProduits',
    initialState: initialState,
    reducers:{
        ajouterProduit:(state,action)=>{
            state.produits.push(action.payload)
        },
        supprimerProduits:(state,action)=>{
            state.produits=state.produits.filter((p)=>p.id===action.payload.id)
        },
        modifier:(state,action)=>{
           const pIndex = state.produits.findIndex(p => p.id === action.payload.id);
            if(pIndex!==-1){
                state.produits[pIndex]= {...state.produits[pIndex],
                ...action.payload}
            }
        }
    }
})