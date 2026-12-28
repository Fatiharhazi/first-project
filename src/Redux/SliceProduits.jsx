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
            image:'public/hoodies.jpeg'},
            {
            id: 4,
            nom:'T-shirt',
            price:15,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:false,
            image:'public/tesh2.jpg'
            },
            {
            id: 5,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/img3.jpg'
            },
            {
            id: 6,
            nom:'T-shirt',
            price:15,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:false,
            image:'public/tesh3.jpg'
            },
            {
            id: 7,
            nom:'t-shirt',
            price:30,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:false,
            image:'public/tesh4.jpg'
            },
            {
            id: 8,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/img4.jpg'
            },
            {
            id: 9,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/img5.jpg'
            },
            {
            id: 10,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/img6.jpg'
            },
            {
            id: 11,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/img7.jpg'
            },
            {
            id: 12,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/img8.jpg'
            },
            {
            id: 13,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/img9.jpg'
            },{
            id: 14,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/img10.jpg'
            },
            
            {
            id: 15,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/img11.jpg'
            },
            {
            id: 16,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/tesh4.jpg'
            },{
            id: 17,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/tesh5.jpg'
            },
            {
            id: 18,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/tesh6.jpg'
            },
            {
            id: 19,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/tesh7.jpg'
            },
            {
            id: 20,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/tesh8.jpg'
            },
            {
            id: 21,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/tesh9.jpg'
            },
            {
            id: 22,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/tesh10.jpg'
            },
            {
            id: 23,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/tesh11.jpg'
            },
            {
            id: 24,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/tesh12.jpg'
            },
            {
            id: 25,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/tesh13.jpg'
            },
            {
            id: 26,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/tesh14.jpg'
            },
            {
            id: 27,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/tesh15.jpg'
            },
            {
            id: 28,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/tesh16.jpg'
            },
            {
            id: 29,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/tesh17.jpg'
            },
            {
            id: 30,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/tesh18.jpg'
            },
            {
            id: 31,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/tesh19.jpg'
            },
            {
            id: 32,
            nom:'T-shirt',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/tesh20.jpg'
            },
            {
            id: 33,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/img11.jpg'
            },
            {
            id: 34,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/img12.jpg'
            },
            {
            id: 35,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/img13.jpg'
            },{
            id: 36,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/img14.jpg'
            },{
            id: 37,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/img15.jpg'
            },{
            id: 38,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/img16.jpg'
            },
            {
            id: 39,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/img17.jpg'
            },
            {
            id: 40,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/img18.jpg'
            },
            {
            id: 41,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'femme',
            soldes:true,
            image:'public/img19.jpg'
            },
            {
            id: 42,
            nom:'hoodie',
            price:20,
            description:'produit de test',
            size:'M',
            genre:'homme',
            soldes:true,
            image:'public/img20.jpg'
            }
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