import { configureStore } from "@reduxjs/toolkit";

import cartSlice, { readCart, persistCart, setCartItems } from '../Features/cartSlice'
import authSlice, { persistAuth } from '../Features/authSlice'
import wishlistSlice, { readWishlist, persistWishlist, setWishlist } from '../Features/wishlistSlice'
import compareSlice, { readCompare, persistCompare, setCompare } from '../Features/compareSlice'

const store = configureStore({
    reducer:{
        cart: cartSlice,
        auth: authSlice,
        wishlist: wishlistSlice,
        compare: compareSlice
    }
})

// the cart, wishlist and compare list are saved per account; load the logged-in user's (also on page refresh)
const userEmail = () => store.getState().auth.currentUser?.email;
const loadUserData = () => {
    store.dispatch(setCartItems(readCart(userEmail())));
    store.dispatch(setWishlist(readWishlist(userEmail())));
    store.dispatch(setCompare(readCompare(userEmail())));
}
loadUserData();

let last = store.getState();
store.subscribe(() => {
    const state = store.getState();
    const prev = last;
    last = state;

    if (state.auth !== prev.auth) {
        persistAuth(state.auth);
        // login / logout: swap to that user's saved cart, wishlist and compare list (empty when logged out)
        if (state.auth.currentUser?.email !== prev.auth.currentUser?.email) {
            loadUserData();
            return;
        }
    }
    if (state.cart !== prev.cart) persistCart(userEmail(), state.cart);
    if (state.wishlist !== prev.wishlist) persistWishlist(userEmail(), state.wishlist.ids);
    if (state.compare.ids !== prev.compare.ids) persistCompare(userEmail(), state.compare.ids);
})

export default store;
