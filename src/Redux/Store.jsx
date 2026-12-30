import { configureStore} from "@reduxjs/toolkit";
import {SliceProduits} from "./SliceProduits";
import { slicePanier } from "./SlicePanier";
import SliceCommande  from "./SliceCommands";
export const store = configureStore({
    reducer:{
        produits:SliceProduits.reducer,
        panier:slicePanier.reducer,
        commandes:SliceCommande,
    }
})
