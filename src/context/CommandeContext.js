import React, { createContext, useState, useEffect, useContext } from 'react';
import {
    getCommandes,
    getCommandesByPatient,
    addCommande as addService,
    updateCommandeStatus as updateStatusService
} from '../services/commande.service';
import { useAuth } from './AuthContext';

const CommandeContext = createContext();

export const CommandeProvider = ({ children }) => {
    const { user } = useAuth();
    const [commandes, setCommandes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            loadCommandes();
        } else {
            setCommandes([]);
        }
    }, [user]);

    const loadCommandes = async () => {
        setLoading(true);
        try {
            let data = [];
            if (user.role === 'patient') {
                data = await getCommandesByPatient(user.id);
            } else if (user.role === 'pharmacien') {
                data = await getCommandes();
            }
            setCommandes(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const addCommande = async (commande) => {
        try {
            const newList = await addService(commande);
            await loadCommandes();
        } catch (e) {
            console.error(e);
            throw e;
        }
    };

    const updateCommandeStatus = async (id, status) => {
        try {
            const newList = await updateStatusService(id, status);
            await loadCommandes();
        } catch (e) {
            console.error(e);
            throw e;
        }
    };

    return (
        <CommandeContext.Provider value={{
            commandes,
            loading,
            loadCommandes,
            addCommande,
            updateCommandeStatus
        }}>
            {children}
        </CommandeContext.Provider>
    );
};

export const useCommande = () => useContext(CommandeContext);
