import { configureStore} from "@reduxjs/toolkit";
import {SliceProduits} from "./SliceProduits";
import { slicePanier } from "./SlicePanier";
export const store = configureStore({
    reducer:{
        produits:SliceProduits.reducer,
        panier:slicePanier.reducer,
    }
})
