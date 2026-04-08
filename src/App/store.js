import { configureStore } from "@reduxjs/toolkit";

import productSlice from '../Features/productSlice'
import cartSlice from '../Features/cartSlice'

const store = configureStore({
    reducer:{
        cart: cartSlice,
        product: productSlice
    }
})

export default store;