import { createSlice } from "@reduxjs/toolkit";

// The wishlist keeps product ids only; product details come from Data/Products/products.js.
// It is saved per account in this browser, so each user gets their own list back after logging in.
const keyFor = (email) => `mobstore_wishlist_${email}`;

export const readWishlist = (email) => {
    if (!email) return [];
    try {
        const ids = JSON.parse(localStorage.getItem(keyFor(email)));
        return Array.isArray(ids) ? ids : [];
    } catch {
        return [];
    }
}

export const persistWishlist = (email, ids) => {
    if (!email) return;
    try {
        localStorage.setItem(keyFor(email), JSON.stringify(ids));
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
