import { useAuthContext } from "./useAuthContext"

export const useLogout = () => {
    const { dispatch } = useAuthContext();

    const logout = () => {

        //remove data from local sorage
        localStorage.removeItem("user")

        //updatencontext
        dispatch({ type: "LOGOUT" })
    }
    return { logout };

}