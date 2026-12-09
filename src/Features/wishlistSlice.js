import { createSlice } from "@reduxjs/toolkit";

// The wishlist keeps product ids only; product details come from Data/Products/products.js.
// It is saved in this browser, so the list is still there on the next visit.
const WISHLIST_KEY = "mobstore_wishlist";

export const readWishlist = () => {
    try {
        const ids = JSON.parse(localStorage.getItem(WISHLIST_KEY));
        return Array.isArray(ids) ? ids : [];
    } catch {
        return [];
    }
}

export const persistWishlist = (ids) => {
    try {
        localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
    } catch {
        // storage unavailable — the list still works until the page is closed
    }
}

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: { ids: [] },
    reducers: {
        setWishlist(state, action) {
            state.ids = action.payload;
        },
        toggleWishlist(state, action) {
            const id = action.payload;
            state.ids = state.ids.includes(id)
                ? state.ids.filter((x) => x !== id)
                : [id, ...state.ids]; // newest first
        },
        removeFromWishlist(state, action) {
            state.ids = state.ids.filter((x) => x !== action.payload);
        },
        clearWishlist(state) {
            state.ids = [];
        }
    }
})

export const { setWishlist, toggleWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
