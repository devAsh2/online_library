import { createSlice } from "@reduxjs/toolkit";

// Very simple cart slice used by the BookDetails page to
// demonstrate adding/removing books from a cart-like list.
const cartSlice = createSlice({
    name:"cart",
    initialState:{
        // For demo purposes we keep a flat array of items.
        items:["book1","book2"],
    },
    reducers:{
        // Add a new item to the cart.
        addItem:(state,action)=>{
            state.items.push(action.payload);
        },
        // Remove the last item from the cart.
        removeItem:(state,action)=>{
            state.items.pop()
        },
        // Clear all items from the cart.
        clearCart:(state,action)=>{
            state.items.length = 0
        }
    }
})

export const {addItem,removeItem,clearCart} = cartSlice.actions;
export default cartSlice.reducer;