import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

const withAuth = (WrappedComponent) => {
    const AuthComponent = (props) => {
        const { handleTokenLogin } = useContext(AuthContext);
        const navigate = useNavigate();
        

        const [isAuthenticated, setIsAuthenticated] = useState(false);
        const [isLoading, setIsLoading] = useState(true);

        useEffect(() => {
            const verifyToken = async () => {
                const token = localStorage.getItem("token");
                
                if (token) {
                    const isValid = await handleTokenLogin(token);
                    if (isValid) {
                        setIsAuthenticated(true);
                    } else {
                        navigate("/guest");
                    }
                } else {
                    navigate("/guest");
                }
                
                setIsLoading(false); 
            };

            verifyToken();
            
        }, [handleTokenLogin, navigate]);

        if (isLoading) {
            return <div>Loading...</div>; 
        }

        if (!isAuthenticated) {
            return null; 
        }

       
        return <WrappedComponent {...props} />;
    };

    return AuthComponent;
};

export default withAuth;