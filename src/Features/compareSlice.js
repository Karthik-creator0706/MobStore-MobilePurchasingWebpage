import { createSlice } from "@reduxjs/toolkit";

// Phones picked for side-by-side comparison (product ids, max 3).
// Saved in this browser, like the cart and wishlist.
export const MAX_COMPARE = 3;

const COMPARE_KEY = "mobstore_compare";

export const readCompare = () => {
    try {
        const ids = JSON.parse(localStorage.getItem(COMPARE_KEY));
        return Array.isArray(ids) ? ids.slice(0, MAX_COMPARE) : [];
    } catch {
        return [];
    }
}

export const persistCompare = (ids) => {
    try {
        localStorage.setItem(COMPARE_KEY, JSON.stringify(ids));
    } catch {
        // storage unavailable — the list still works until the page is closed
    }
}

const compareSlice = createSlice({
    name: "compare",
    // full: set when someone tries to add a 4th phone, so the tray can say why nothing happened
    initialState: { ids: [], full: false },
    reducers: {
        setCompare(state, action) {
            state.ids = action.payload.slice(0, MAX_COMPARE);
            state.full = false;
        },
        toggleCompare(state, action) {
            const id = action.payload;
            if (state.ids.includes(id)) {
                state.ids = state.ids.filter((x) => x !== id);
                state.full = false;
            } else if (state.ids.length < MAX_COMPARE) {
                state.ids.push(id);
            } else {
                state.full = true;
            }
        },
        removeFromCompare(state, action) {
            state.ids = state.ids.filter((x) => x !== action.payload);
            state.full = false;
        },
        clearCompare(state) {
            state.ids = [];
            state.full = false;
        },
        dismissCompareFull(state) {
            state.full = false;
        }
    }
})

export const { setCompare, toggleCompare, removeFromCompare, clearCompare, dismissCompareFull } = compareSlice.actions;
export default compareSlice.reducer;
