import { createContext } from "react";

const loginContext = createContext();

export const loginProvider = ({children}) => {
    return (
        <loginContext.Provider value={}>{children }</loginContext.Provider>
    )
}