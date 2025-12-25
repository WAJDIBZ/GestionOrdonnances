import { getItem, saveItem } from './storage.service';
import { decreaseStock } from './medicament.service';

const COMMANDE_KEY = 'commandes';

export const getCommandes = async () => {
    return (await getItem(COMMANDE_KEY)) || [];
};

export const getCommandesByPatient = async (patientId) => {
    const all = await getCommandes();
    return all.filter(c => c.patientId === patientId);
};

export const getCommandesByPharmacien = async () => {
    return await getCommandes();
};

export const isOrdonnanceAlreadyOrdered = async (ordonnanceId, patientId) => {
    const commandes = await getCommandesByPatient(patientId);
    return commandes.some(c => c.ordonnanceId === ordonnanceId);
};

export const addCommande = async (commande) => {
    const cmds = await getCommandes();
    const newCmd = {
        ...commande,
        id: 'cmd_' + Date.now(),
        dateCreation: new Date().toISOString(),
        status: 'en_attente'
    };
    const newList = [...cmds, newCmd];
    await saveItem(COMMANDE_KEY, newList);
    return newList;
};

export const updateCommandeStatus = async (id, status, medicaments = null) => {
    const cmds = await getCommandes();
    const newList = cmds.map((c) =>
        c.id === id ? { ...c, status } : c
    );
    await saveItem(COMMANDE_KEY, newList);
    
    if (status === 'en_preparation' && medicaments) {
        await decreaseStock(medicaments);
    }
    
    return newList;
};
