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
                // Pharmacist or others might see all or handle differently
                // For now, let's say pharmacists don't see ordonnances directly in this list
                // or they see all. Let's assume they don't need this context populated the same way.
                // But for simplicity, let's fetch all if needed, or empty.
                // The spec says "Patient consults ordonnances". Pharmacist consults "Commandes".
                // So maybe empty for pharmacist.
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
