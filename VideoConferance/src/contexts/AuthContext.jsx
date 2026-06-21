import axios from "axios";
import httpStatus from "http-status";
import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import server from "../environment";

export const AuthContext = createContext({});

const client = axios.create({
    baseURL: server
});

export const AuthProvider = ({ children }) => {
    const [userData, setUserData] = useState(null);

    const router = useNavigate();

    const handleRegister = async (name, username, password) => {
        try {
            let request = await client.post("/register", {
                name: name,
                username: username,
                password: password
            });

            if (request.status === httpStatus.CREATED) {
                return request.data.message;
            }
        } catch (err) {
            throw err;
        }
    }

    const handleLogin = async (username, password) => {
        try {
            let request = await client.post("/login", {
                username: username,
                password: password
            });

            console.log(username, password);
            console.log(request.data);

            if (request.status === httpStatus.OK) {
                localStorage.setItem("token", request.data.token);
                router("/home");
            }
        } catch (err) {
            throw err;
        }
    }
  const handleTokenLogin = async (token) => {
    try {
        const response = await client.post("/tokenLogin", {
            token: token
        });

        // If the request succeeds
        if (response.status === httpStatus.OK) {
            return true;
        }
        
        // Catch-all for any other successful-range statuses
        return false;

    } catch (error) {
        if (error.response) {
            if (error.response.status === httpStatus.UNAUTHORIZED) {
                console.warn("Token not found/invalid.");
                return false; 
            }
        }

        
        console.error("Authentication error:", error);
        return false;
    }
  

}
const getHistoryOfUser = async () => {
        try {
            let request = await client.get("/get_all_activity", {
                params: {
                    token: localStorage.getItem("token")
                }
            });
            return request.data
        } catch
         (err) {
            throw err;
        }
    }

    const addToUserHistory = async (meetingcode) => {
        try {
            let request = await client.post("/add_to_activity", {
                token: localStorage.getItem("token"),
                meetingCode: meetingcode
            });
            return request
        } catch (e) {
            throw e;
        }
    }
    return (
        <AuthContext.Provider value={{ handleRegister, handleLogin, userData, setUserData,handleTokenLogin,addToUserHistory,getHistoryOfUser}}>
            {children}
        </AuthContext.Provider>
    );
};