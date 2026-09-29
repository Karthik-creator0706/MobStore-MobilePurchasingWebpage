import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { request } from "../App/api";

// Accounts are stored in the in-browser database (App/api.js).
// Only the logged-in session is kept in the browser.
const SESSION_KEY = "mobstore_session";

const readSession = (storage) => {
    try {
        const value = storage.getItem(SESSION_KEY);
        return value ? JSON.parse(value) : null;
    } catch {
        return null;
    }
}

// Passwords are saved as SHA-256 hashes, never as plain text.
// Demo-level only — a real store would check passwords on a server.
const hashPassword = async (password) => {
    if (!window.crypto?.subtle) {
        throw new Error("Secure context required — open the site on http://localhost");
    }
    const bytes = new TextEncoder().encode(password);
    const digest = await window.crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

const findByEmail = (email) => request(`/users?email=${encodeURIComponent(email)}`);

export const registerUser = createAsyncThunk(
    "auth/register",
    async ({ username, email, password }, { rejectWithValue }) => {
        try {
            const normalizedEmail = email.trim().toLowerCase();
            const existing = await findByEmail(normalizedEmail);
            if (existing.length > 0) {
                return rejectWithValue("An account with this email already exists");
            }
            const user = await request("/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username,
                    email: normalizedEmail,
                    password: await hashPassword(password),
                    createdAt: new Date().toISOString()
                })
            });
            // not logged in yet — the user signs in on the Login tab next
            return { username: user.username, email: user.email };
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
)

export const loginUser = createAsyncThunk(
    "auth/login",
    async ({ email, password, remember }, { rejectWithValue }) => {
        try {
            const [user] = await findByEmail(email.trim().toLowerCase());
            if (!user || user.password !== await hashPassword(password)) {
                return rejectWithValue("Invalid email or password");
            }
            // role is "admin" for store admins (see the demo accounts in App/api.js), otherwise "customer"
            return { id: user.id, username: user.username, email: user.email, role: user.role || "customer", remember };
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
)

const initialState = {
    currentUser: readSession(localStorage) || readSession(sessionStorage),
    status: "idle",
    error: null
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout(state) {
            state.currentUser = null;
            state.error = null;
        },
        clearError(state) {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        [registerUser, loginUser].forEach((thunk) => {
            builder
                .addCase(thunk.pending, (state) => {
                    state.status = "loading";
                    state.error = null;
                })
                .addCase(thunk.rejected, (state, action) => {
                    state.status = "idle";
                    state.error = action.payload || "Something went wrong";
                });
        });
        builder
            .addCase(registerUser.fulfilled, (state) => {
                state.status = "idle";
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.status = "idle";
                state.currentUser = action.payload;
            });
    }
})

// Called from store.subscribe to keep the session in sync with state
export const persistAuth = (auth) => {
    try {
        localStorage.removeItem(SESSION_KEY);
        sessionStorage.removeItem(SESSION_KEY);
        localStorage.removeItem("mobstore_users"); // old storage from an earlier version
        if (auth.currentUser) {
            const storage = auth.currentUser.remember ? localStorage : sessionStorage;
            storage.setItem(SESSION_KEY, JSON.stringify(auth.currentUser));
        }
    } catch {
        // storage unavailable (private mode etc.) — app still works for this session
    }
}

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
