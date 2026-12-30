import { createSlice} from "@reduxjs/toolkit";

const initialState = { commande: [] };
const SliceCommande=createSlice({
    name:'SliceCommande',
    initialState,
    reducers:{
        ajouteCommande :(state,action)=>{
            state.commande.push(action.payload)
        },
    }
});
export default SliceCommande.reducer;
export const {ajouteCommande}=SliceCommande.actions;