import { getItem, saveItem } from './storage.service';

const ORDONNANCE_KEY = 'ordonnances';

const INITIAL_ORDONNANCES = [
    {
        id: 'o888',
        patientId: 'u_patient_1',
        medecinId: 'd001',
        medecin: 'Gregory House',
        medecinSpecialite: 'Médecine Diagnostique',
        date: '2025-01-20',
        medicaments: [
            { idMedicament: 'm001', nom: 'Doliprane', dosage: '500 mg', forme: 'Comprimé', quantiteParJour: 2, duree: 5 },
            { idMedicament: 'm003', nom: 'Amoxicilline', dosage: '1 g', forme: 'Poudre', quantiteParJour: 3, duree: 7 }
        ]
    },
    {
        id: 'o999',
        patientId: 'u_patient_1',
        medecinId: 'd002',
        medecin: 'Stephen Strange',
        medecinSpecialite: 'Neurochirurgie',
        date: '2025-12-11',
        medicaments: [
            { idMedicament: 'm002', nom: 'Spasfon', dosage: '80 mg', forme: 'Comprimé', quantiteParJour: 3, duree: 3 }
        ]
    },
    {
        id: 'o777',
        patientId: 'u_patient_2',
        medecinId: 'd003',
        medecin: 'Meredith Grey',
        medecinSpecialite: 'Chirurgie Générale',
        date: '2025-12-20',
        medicaments: [
            { idMedicament: 'm004', nom: 'Voltarène', dosage: '1%', forme: 'Gel', quantiteParJour: 2, duree: 10 }
        ]
    },
    {
        id: 'o666',
        patientId: 'u_patient_3',
        medecinId: 'd005',
        medecin: 'James Wilson',
        medecinSpecialite: 'Oncologie',
        date: '2025-12-22',
        medicaments: [
            { idMedicament: 'm001', nom: 'Doliprane', dosage: '500 mg', forme: 'Comprimé', quantiteParJour: 3, duree: 7 },
            { idMedicament: 'm002', nom: 'Spasfon', dosage: '80 mg', forme: 'Comprimé', quantiteParJour: 2, duree: 5 }
        ]
    }
];

export const getOrdonnances = async () => {
    const data = await getItem(ORDONNANCE_KEY);
    if (!data || !data[0]?.medecin) {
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
