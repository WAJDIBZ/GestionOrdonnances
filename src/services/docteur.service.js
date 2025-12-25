import { getItem, saveItem } from './storage.service';

const DOCTEUR_KEY = 'docteurs';

const INITIAL_DOCTEURS = [
    {
        id: 'd001',
        nom: 'House',
        prenom: 'Gregory',
        specialite: 'Médecine Diagnostique',
        telephone: '20123456',
        email: 'g.house@hopital.tn'
    },
    {
        id: 'd002',
        nom: 'Strange',
        prenom: 'Stephen',
        specialite: 'Neurochirurgie',
        telephone: '20654321',
        email: 's.strange@hopital.tn'
    },
    {
        id: 'd003',
        nom: 'Grey',
        prenom: 'Meredith',
        specialite: 'Chirurgie Générale',
        telephone: '20789456',
        email: 'm.grey@hopital.tn'
    },
    {
        id: 'd004',
        nom: 'Shepherd',
        prenom: 'Derek',
        specialite: 'Neurologie',
        telephone: '20147852',
        email: 'd.shepherd@hopital.tn'
    },
    {
        id: 'd005',
        nom: 'Wilson',
        prenom: 'James',
        specialite: 'Oncologie',
        telephone: '20369852',
        email: 'j.wilson@hopital.tn'
    }
];

export const getDocteurs = async () => {
    const data = await getItem(DOCTEUR_KEY);
    if (!data) {
        await saveItem(DOCTEUR_KEY, INITIAL_DOCTEURS);
        return INITIAL_DOCTEURS;
    }
    return data;
};

export const getDocteurById = async (id) => {
    const docteurs = await getDocteurs();
    return docteurs.find(d => d.id === id) || null;
};

export const getDocteurByName = async (nom) => {
    const docteurs = await getDocteurs();
    return docteurs.find(d => 
        d.nom.toLowerCase() === nom.toLowerCase() || 
        `${d.prenom} ${d.nom}`.toLowerCase() === nom.toLowerCase()
    ) || null;
};

export const getFullDocteurName = (docteur) => {
    if (!docteur) return 'Médecin inconnu';
    return `Dr. ${docteur.prenom} ${docteur.nom}`;
};
