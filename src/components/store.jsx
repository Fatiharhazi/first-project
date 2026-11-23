import { configureStore} from "@reduxjs/toolkit";
import {SliceProduits} from "./SliceProduits";
export const store = configureStore({
    reducer:{
        produits:SliceProduits.reducer,
    }
})
