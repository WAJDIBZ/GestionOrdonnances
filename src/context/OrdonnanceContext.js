import React, { createContext, useState, useEffect, useContext } from 'react';
import { getOrdonnancesByPatient, getOrdonnances } from '../services/ordonnance.service';
import { useAuth } from './AuthContext';

const OrdonnanceContext = createContext();

export const OrdonnanceProvider = ({ children }) => {
    const { user } = useAuth();
    const [ordonnances, setOrdonnances] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            loadOrdonnances();
        } else {
            setOrdonnances([]);
        }
    }, [user]);

    const loadOrdonnances = async () => {
        setLoading(true);
        try {
            let data = [];
            if (user.role === 'patient') {
                data = await getOrdonnancesByPatient(user.id);
            } else {
                data = [];
            }
            setOrdonnances(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <OrdonnanceContext.Provider value={{ ordonnances, loading, loadOrdonnances }}>
            {children}
        </OrdonnanceContext.Provider>
    );
};

export const useOrdonnance = () => useContext(OrdonnanceContext);
