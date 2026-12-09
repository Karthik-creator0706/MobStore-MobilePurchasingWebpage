import { configureStore } from "@reduxjs/toolkit";

import cartSlice, { readCart, persistCart, setCartItems } from '../Features/cartSlice'
import wishlistSlice, { readWishlist, persistWishlist, setWishlist } from '../Features/wishlistSlice'
import compareSlice, { readCompare, persistCompare, setCompare } from '../Features/compareSlice'

const store = configureStore({
    reducer:{
        cart: cartSlice,
        wishlist: wishlistSlice,
        compare: compareSlice
    }
})

// the cart, wishlist and compare list are saved in this browser; load them on page refresh
store.dispatch(setCartItems(readCart()));
store.dispatch(setWishlist(readWishlist()));
store.dispatch(setCompare(readCompare()));

let last = store.getState();
store.subscribe(() => {
    const state = store.getState();
    const prev = last;
    last = state;

    if (state.cart !== prev.cart) persistCart(state.cart);
    if (state.wishlist !== prev.wishlist) persistWishlist(state.wishlist.ids);
    if (state.compare.ids !== prev.compare.ids) persistCompare(state.compare.ids);
})

export default store;
