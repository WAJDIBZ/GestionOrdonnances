import React, { createContext, useState, useEffect, useContext } from 'react';
import {
    getMedicaments,
    addMedicament as addService,
    updateMedicament as updateService,
    deleteMedicament as deleteService
} from '../services/medicament.service';

const MedicamentContext = createContext();

export const MedicamentProvider = ({ children }) => {
    const [medicaments, setMedicaments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadMedicaments();
    }, []);

    const loadMedicaments = async () => {
        setLoading(true);
        try {
            const data = await getMedicaments();
            setMedicaments(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const addMedicament = async (med) => {
        try {
            const newList = await addService(med);
            setMedicaments(newList);
        } catch (e) {
            console.error(e);
            throw e;
        }
    };

    const updateMedicament = async (id, med) => {
        try {
            const newList = await updateService(id, med);
            setMedicaments(newList);
        } catch (e) {
            console.error(e);
            throw e;
        }
    };

    const deleteMedicament = async (id) => {
        try {
            const newList = await deleteService(id);
            setMedicaments(newList);
        } catch (e) {
            console.error(e);
            throw e;
        }
    };

    return (
        <MedicamentContext.Provider value={{
            medicaments,
            loading,
            loadMedicaments,
            addMedicament,
            updateMedicament,
            deleteMedicament
        }}>
            {children}
        </MedicamentContext.Provider>
    );
};

export const useMedicament = () => useContext(MedicamentContext);
