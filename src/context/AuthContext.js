import React, { createContext, useState, useEffect, useContext } from 'react';
import { login as loginService, logout as logoutService, getCurrentUser } from '../services/auth.service';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkUser();
    }, []);

    const checkUser = async () => {
        try {
            const storedUser = await getCurrentUser();
            if (storedUser) {
                setUser(storedUser);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        setLoading(true);
        try {
            const loggedUser = await loginService(email, password);
            setUser(loggedUser);
            return loggedUser;
        } catch (e) {
            throw e;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            await logoutService();
            setUser(null);
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
