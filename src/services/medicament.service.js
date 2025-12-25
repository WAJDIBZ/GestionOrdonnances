import { getItem, saveItem } from './storage.service';

const MEDICAMENT_KEY = 'medicaments';

const INITIAL_MEDICAMENTS = [
    { id: 'm001', nom: 'Doliprane', dosage: '500 mg', forme: 'Comprimé', qteStock: 120 },
    { id: 'm002', nom: 'Spasfon', dosage: '80 mg', forme: 'Comprimé', qteStock: 50 },
    { id: 'm003', nom: 'Amoxicilline', dosage: '1 g', forme: 'Poudre', qteStock: 30 },
    { id: 'm004', nom: 'Voltarène', dosage: '1%', forme: 'Gel', qteStock: 25 },
];

export const getMedicaments = async () => {
    const data = await getItem(MEDICAMENT_KEY);
    if (!data) {
        await saveItem(MEDICAMENT_KEY, INITIAL_MEDICAMENTS);
        return INITIAL_MEDICAMENTS;
    }
    return data;
};

export const getMedicamentById = async (id) => {
    const meds = await getMedicaments();
    return meds.find(m => m.id === id) || null;
};

export const getMedicamentByName = async (nom) => {
    const meds = await getMedicaments();
    return meds.find(m => m.nom.toLowerCase() === nom.toLowerCase()) || null;
};

export const addMedicament = async (medicament) => {
    const meds = await getMedicaments();
    const newMed = { ...medicament, id: Date.now().toString() };
    const newList = [...meds, newMed];
    await saveItem(MEDICAMENT_KEY, newList);
    return newList;
};

export const updateMedicament = async (id, updated) => {
    const meds = await getMedicaments();
    const newList = meds.map((m) => (m.id === id ? { ...m, ...updated } : m));
    await saveItem(MEDICAMENT_KEY, newList);
    return newList;
};

export const deleteMedicament = async (id) => {
    const meds = await getMedicaments();
    const newList = meds.filter((m) => m.id !== id);
    await saveItem(MEDICAMENT_KEY, newList);
    return newList;
};

export const decreaseStock = async (medicaments) => {
    const stockMedicaments = await getMedicaments();
    
    const updatedStock = stockMedicaments.map(stockMed => {
        const orderedMed = medicaments.find(m => m.id === stockMed.id || m.nom === stockMed.nom);
        if (orderedMed) {
            const quantiteToDecrease = orderedMed.quantite || (orderedMed.quantiteParJour * orderedMed.duree) || 1;
            return {
                ...stockMed,
                qteStock: Math.max(0, stockMed.qteStock - quantiteToDecrease)
            };
        }
        return stockMed;
    });
    
    await saveItem(MEDICAMENT_KEY, updatedStock);
    return updatedStock;
};

export const validateMedicamentsDisponibilite = async (medicaments) => {
    const stockMedicaments = await getMedicaments();
    const indisponibles = [];
    const stockInsuffisant = [];
    const stockEpuise = [];

    for (const med of medicaments) {
        const stockMed = stockMedicaments.find(m => m.id === med.id || m.nom === med.nom);
        const quantiteNeeded = med.quantite || (med.quantiteParJour * med.duree) || 1;
        
        if (!stockMed) {
            indisponibles.push(med.nom);
        } else if (stockMed.qteStock === 0) {
            stockEpuise.push(med.nom);
        } else if (stockMed.qteStock < quantiteNeeded) {
            stockInsuffisant.push({ nom: med.nom, stockActuel: stockMed.qteStock, demande: quantiteNeeded });
        }
    }

    return {
        valide: indisponibles.length === 0 && stockInsuffisant.length === 0 && stockEpuise.length === 0,
        indisponibles,
        stockInsuffisant,
        stockEpuise
    };
};
