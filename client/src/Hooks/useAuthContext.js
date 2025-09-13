import { AuthContext } from "../context/AuthContent";
import { useContext } from "react";

export const useAuthContext =()=>{
    const context = useContext(AuthContext)

    if(!context){
        throw Error("useAuth can not be used")
    }

    return context
}
