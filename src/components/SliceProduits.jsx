import { createSlice } from "@reduxjs/toolkit";

const initialState={
    produits:[{
        id: 1,
        nom:'hoodie',
        price:20,
        description:'produit de test',
        size:'M',
        genre:'femme',
        soldes:true,
        image:'public/hoodies.jpeg'},
        {
        id: 2,
        nom:'T-shirt',
        price:15,
        description:'produit de test',
        size:'M',
        genre:'femme',
        soldes:false,
        image:'public/t-shirt.jpeg'},
        {
            id: 3,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/hoodies.jpeg'}
        ]
    
}

const SliceProduits=createSlice({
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
export const {ajouterProduit,supprimerProduits,modifier}=SliceProduits.actions;
export {SliceProduits} ;