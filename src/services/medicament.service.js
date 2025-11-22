import { getItem, saveItem } from './storage.service';

const MEDICAMENT_KEY = 'medicaments';

const INITIAL_MEDICAMENTS = [
    { id: 'm001', nom: 'Doliprane', dosage: '500 mg', forme: 'Comprimé', quantiteStock: 120 },
    { id: 'm002', nom: 'Spasfon', dosage: '80 mg', forme: 'Comprimé', quantiteStock: 50 },
    { id: 'm003', nom: 'Amoxicilline', dosage: '1 g', forme: 'Poudre', quantiteStock: 30 },
    { id: 'm004', nom: 'Voltarène', dosage: '1%', forme: 'Gel', quantiteStock: 25 },
];

export const getMedicaments = async () => {
    const data = await getItem(MEDICAMENT_KEY);
    if (!data) {
        // Seed initial data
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
