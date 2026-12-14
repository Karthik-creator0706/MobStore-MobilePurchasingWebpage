import { createSlice } from "@reduxjs/toolkit";
import { findProduct } from "../Data/Products/catalog";

export const MAX_QUANTITY = 10;

const initialState = {
    products: [],
    totalQuantity: 0,
    totalPrice: 0
}

const cartItem = (product, quantity) => ({
    id: product.id,
    type: product.type,
    brand: product.brand,
    series: product.series,
    releasedYear: product.releasedYear,
    price: product.price,
    image: product.image,
    quantity,
    totalPrice: product.price * quantity
})

// totals are always recalculated from the items, so they can't drift
const recalc = (state) => {
    state.products.forEach((item) => { item.totalPrice = item.price * item.quantity; });
    state.totalQuantity = state.products.reduce((sum, item) => sum + item.quantity, 0);
    state.totalPrice = state.products.reduce((sum, item) => sum + item.totalPrice, 0);
}

const findItem = (state, id) => state.products.find((item) => item.id === id);

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        // addToCart(product) adds one; addToCart(product, 3) adds three (never above MAX_QUANTITY)
        addToCart: {
            reducer(state, action) {
                const { product, quantity } = action.payload;
                const item = findItem(state, product.id);
                if (item) {
                    item.quantity = Math.min(item.quantity + quantity, MAX_QUANTITY);
                } else {
                    state.products.push(cartItem(product, Math.min(quantity, MAX_QUANTITY)));
                }
                recalc(state);
            },
            prepare(product, quantity = 1) {
                return { payload: { product, quantity } };
            }
        },
        removeFromCart(state, action) {
            state.products = state.products.filter((item) => item.id !== action.payload);
            recalc(state);
        },
        increaseQuantity(state, action) {
            const item = findItem(state, action.payload);
            if (item && item.quantity < MAX_QUANTITY) {
                item.quantity++;
                recalc(state);
            }
        },
        decreaseQuantity(state, action) {
            const item = findItem(state, action.payload);
            if (item && item.quantity > 1) {
                item.quantity--;
                recalc(state);
            }
        },
        clearCart() {
            return initialState;
        },
        // restore a saved cart ([{ id, quantity }]) using the current product data
        setCartItems(state, action) {
            state.products = action.payload
                .map(({ id, quantity }) => {
                    const product = findProduct(id);
                    const qty = Math.min(Math.max(Math.floor(quantity) || 0, 0), MAX_QUANTITY);
                    return product && qty > 0 ? cartItem(product, qty) : null;
                })
                .filter(Boolean);
            recalc(state);
        }
    }
})

// ---------- saving the cart in this browser ----------
// Only ids and quantities are stored: image paths change between builds, so
// the rest is filled in again from the product data when the cart is restored.

const CART_KEY = "mobstore_cart";

export const readCart = () => {
    try {
        const items = JSON.parse(localStorage.getItem(CART_KEY));
        return Array.isArray(items) ? items.filter((item) => item && typeof item === "object") : [];
    } catch {
        return [];
    }
}

export const persistCart = (cart) => {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart.products.map(({ id, quantity }) => ({ id, quantity }))));
    } catch {
        // storage unavailable — the cart still works until the page is closed
    }
}

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart, setCartItems } = cartSlice.actions;
export default cartSlice.reducer;
