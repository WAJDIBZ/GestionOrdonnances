export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || email.trim() === '') {
        return { valide: false, message: 'L\'email est obligatoire' };
    }
    if (!emailRegex.test(email)) {
        return { valide: false, message: 'Format d\'email invalide' };
    }
    return { valide: true };
};

export const validatePassword = (password) => {
    if (!password || password.trim() === '') {
        return { valide: false, message: 'Le mot de passe est obligatoire' };
    }
    if (password.length < 3) {
        return { valide: false, message: 'Le mot de passe doit contenir au moins 3 caractères' };
    }
    return { valide: true };
};

export const validateRequired = (value, fieldName) => {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
        return { valide: false, message: `${fieldName} est obligatoire` };
    }
    return { valide: true };
};

export const validateNumber = (value, fieldName, min = 0) => {
    const num = parseInt(value, 10);
    if (isNaN(num)) {
        return { valide: false, message: `${fieldName} doit être un nombre valide` };
    }
    if (num < min) {
        return { valide: false, message: `${fieldName} doit être supérieur ou égal à ${min}` };
    }
    return { valide: true };
};

export const validateMedicamentForm = (data) => {
    const errors = [];

    const nomCheck = validateRequired(data.nom, 'Le nom');
    if (!nomCheck.valide) errors.push(nomCheck.message);

    const dosageCheck = validateRequired(data.dosage, 'Le dosage');
    if (!dosageCheck.valide) errors.push(dosageCheck.message);

    const formeCheck = validateRequired(data.forme, 'La forme');
    if (!formeCheck.valide) errors.push(formeCheck.message);

    const qteCheck = validateNumber(data.qteStock, 'La quantité', 0);
    if (!qteCheck.valide) errors.push(qteCheck.message);

    return {
        valide: errors.length === 0,
        errors
    };
};

export const validateCommandeForm = (data) => {
    const errors = [];

    const adresseCheck = validateRequired(data.adresse, 'L\'adresse de livraison');
    if (!adresseCheck.valide) errors.push(adresseCheck.message);

    if (!data.pharmacie) {
        errors.push('Veuillez sélectionner une pharmacie');
    }

    if (!data.ordonnance || !data.ordonnance.medicaments || data.ordonnance.medicaments.length === 0) {
        errors.push('L\'ordonnance ne contient aucun médicament');
    }

    return {
        valide: errors.length === 0,
        errors
    };
};

export const validateOrdonnanceExpiration = (ordonnance, maxDays = 90) => {
    const ordonnanceDate = new Date(ordonnance.date);
    const today = new Date();
    const diffTime = today - ordonnanceDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays > maxDays) {
        return {
            valide: false,
            message: `Cette ordonnance a expiré (plus de ${maxDays} jours). Veuillez consulter votre médecin.`,
            joursDepasse: diffDays - maxDays
        };
    }

    return { valide: true, joursRestants: maxDays - diffDays };
};
