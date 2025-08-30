import React, { useEffect } from 'react'
import { useState } from 'react'

function useAuth() {
    const isClient = typeof window !== "undefined";
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

    useEffect(() => {
        const checkAuth = () => {
            const user = localStorage.getItem("at") || "";
            setIsAuthenticated(!!user);
        };

        checkAuth();

        window.addEventListener("storage", checkAuth);
       
        return () => {
            window.removeEventListener("storage", checkAuth);
        };
    }, []);
    

    return { isAuthenticated };
}

export default useAuth