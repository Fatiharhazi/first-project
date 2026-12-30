import { createSlice } from "@reduxjs/toolkit";

const initialState={
    produits:[{
        id: 1,
        couleur: ['blue', 'black', 'green'],
        nom:'hoodie',
        price:20,
        description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
        size:['S', 'M', 'L', 'XL'],
        genre:'femme',
        soldes:true,
        image:'public/hoodies.jpeg'},
        {
        id: 2,
        couleur: ['blue', 'black', 'green'],
        nom:'T-shirt',
        price:15,
        description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
        size:['S', 'M', 'L', 'XL'],
        genre:'femme',
        soldes:false,
        image:'public/t-shirt.jpeg'},
        {
            id: 3,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/hoodies.jpeg'},
            {
            id: 4,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:15,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:false,
            image:'public/tesh2.jpg'
            },
            {
            id: 5,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/img3.jpg'
            },
            {
            id: 6,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:15,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:false,
            image:'public/tesh3.jpg'
            },
            {
            id: 7,
            couleur: ['blue', 'black', 'green'],
            nom:'t-shirt',
            price:30,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:false,
            image:'public/tesh4.jpg'
            },
            {
            id: 8,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/img4.jpg'
            },
            {
            id: 9,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/img5.jpg'
            },
            {
            id: 10,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/img6.jpg'
            },
            {
            id: 11,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/img7.jpg'
            },
            {
            id: 12,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/img8.jpg'
            },
            {
            id: 13,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/img9.jpg'
            },{
            id: 14,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/img10.jpg'
            },
            
            {
            id: 15,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/img11.jpg'
            },
            {
            id: 16,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/tesh4.jpg'
            },{
            id: 17,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/tesh5.jpg'
            },
            {
            id: 18,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/tesh6.jpg'
            },
            {
            id: 19,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/tesh7.jpg'
            },
            {
            id: 20,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/tesh8.jpg'
            },
            {
            id: 21,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/tesh9.jpg'
            },
            {
            id: 22,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/tesh10.jpg'
            },
            {
            id: 23,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/tesh11.jpg'
            },
            {
            id: 24,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/tesh12.jpg'
            },
            {
            id: 25,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/tesh13.jpg'
            },
            {
            id: 26,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/tesh14.jpg'
            },
            {
            id: 27,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/tesh15.jpg'
            },
            {
            id: 28,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/tesh16.jpg'
            },
            {
            id: 29,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/tesh17.jpg'
            },
            {
            id: 30,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/tesh18.jpg'
            },
            {
            id: 31,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/tesh19.jpg'
            },
            {
            id: 32,
            couleur: ['blue', 'black', 'green'],
            nom:'T-shirt',
            price:20,
            description:'Un T-shirt léger et agréable à porter, idéal pour un look simple et tendance au quotidien.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/tesh20.jpg'
            },
            {
            id: 33,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/img11.jpg'
            },
            {
            id: 34,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/img12.jpg'
            },
            {
            id: 35,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/img13.jpg'
            },{
            id: 36,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/img14.jpg'
            },{
            id: 37,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/img15.jpg'
            },{
            id: 38,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/img16.jpg'
            },
            {
            id: 39,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/img17.jpg'
            },
            {
            id: 40,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'homme',
            soldes:true,
            image:'public/img18.jpg'
            },
            {
            id: 41,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
            genre:'femme',
            soldes:true,
            image:'public/img19.jpg'
            },
            {
            id: 42,
            couleur: ['blue', 'black', 'green'],
            nom:'hoodie',
            price:20,
            description:'Un hoodie doux et confortable, parfait pour rester au chaud avec un style décontracté.',
            size:['S', 'M', 'L', 'XL'],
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