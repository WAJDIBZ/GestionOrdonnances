import { getItem, saveItem } from './storage.service';

const ORDONNANCE_KEY = 'ordonnances';

const INITIAL_ORDONNANCES = [
    {
        id: 'o888',
        patientId: 'u_patient_1',
        medecinId: 'u_medecin_1',
        medecinName: 'Dr. House',
        date: '2025-01-20',
        medicaments: [
            { idMedicament: 'm001', nom: 'Doliprane', quantiteParJour: 2, duree: 5 },
            { idMedicament: 'm003', nom: 'Amoxicilline', quantiteParJour: 3, duree: 7 }
        ]
    },
    {
        id: 'o999',
        patientId: 'u_patient_1',
        medecinId: 'u_medecin_2',
        medecinName: 'Dr. Strange',
        date: '2025-02-15',
        medicaments: [
            { idMedicament: 'm002', nom: 'Spasfon', quantiteParJour: 3, duree: 3 }
        ]
    }
];

export const getOrdonnances = async () => {
    const data = await getItem(ORDONNANCE_KEY);
    if (!data) {
        await saveItem(ORDONNANCE_KEY, INITIAL_ORDONNANCES);
        return INITIAL_ORDONNANCES;
    }
    return data;
};

export const getOrdonnancesByPatient = async (patientId) => {
    const all = await getOrdonnances();
    return all.filter(o => o.patientId === patientId);
};

export const getOrdonnanceById = async (id) => {
    const all = await getOrdonnances();
    return all.find(o => o.id === id);
};
