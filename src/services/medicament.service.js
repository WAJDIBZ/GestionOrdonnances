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

export const validateMedicamentsDisponibilite = async (medicaments) => {
    const stockMedicaments = await getMedicaments();
    const indisponibles = [];
    const stockInsuffisant = [];

    for (const med of medicaments) {
        const stockMed = stockMedicaments.find(m => m.id === med.id || m.nom === med.nom);
        
        if (!stockMed) {
            indisponibles.push(med.nom);
        } else if (stockMed.qteStock < (med.quantite || 1)) {
            stockInsuffisant.push({ nom: med.nom, stockActuel: stockMed.qteStock, demande: med.quantite || 1 });
        }
    }

    return {
        valide: indisponibles.length === 0 && stockInsuffisant.length === 0,
        indisponibles,
        stockInsuffisant
    };
};
