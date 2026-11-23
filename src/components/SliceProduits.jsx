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
        image:'https://images.unsplash.com/photo-1618354690420-7f8e1c3b5d4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'},
        {
        id: 2,
        nom:'T-shirt',
        price:15,
        description:'produit de test',
        size:'M',
        genre:'femme',
        soldes:false,
        image:'https://images.unsplash.com/photo-1618354690420-7f8e1c3b5d4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'},
        {
            id: 3,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'https://images.unsplash.com/photo-1618354690420-7f8e1c3b5d4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'}
        ]
    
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