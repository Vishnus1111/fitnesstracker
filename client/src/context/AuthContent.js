import { createContext, useReducer,useEffect } from "react";
export const AuthContext = createContext();
export const authReducer = (state, action) => {
    switch (action.type) {
        case 'LOGIN':
            return { user: action.payload };
        case 'LOGOUT':
            return { user: null };
        default:
            return state;
    }
};

// ✅ Fix: Accept children here
const AuthContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, {
        user: null
    });

    useEffect(()=>{
        try {
            const raw = localStorage.getItem("user");
            if (!raw) return;
            const user = JSON.parse(raw);
            // minimal shape check
            if (user && typeof user.token === "string" && user.token.length > 0) {
                dispatch({type:"LOGIN",payload:user})
            } else {
                localStorage.removeItem("user");
            }
        } catch (_) {
            localStorage.removeItem("user");
        }
    },[])
    // console.log("AuthContext state:", state);

    return (
        <AuthContext.Provider value={{ ...state, dispatch }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContextProvider;
