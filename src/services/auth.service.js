import { getItem, saveItem, removeItem } from './storage.service';

const USER_KEY = 'user_session';

// Mock users for the project
const MOCK_USERS = [
    {
        id: 'u_patient_1',
        email: 'patient@test.com',
        password: '123',
        role: 'patient',
        name: 'Jean Dupont',
        age: 45,
        adresse: '10 rue des Lilas',
        telephone: '0600000000'
    },
    {
        id: 'u_pharma_1',
        email: 'pharma@test.com',
        password: '123',
        role: 'pharmacien',
        name: 'Pharmacie Centrale',
        adresse: '5 Avenue de la République'
    }
];

export const login = async (email, password) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const user = MOCK_USERS.find(u => u.email === email && u.password === password);

    if (user) {
        // Save session
        await saveItem(USER_KEY, user);
        return user;
    } else {
        throw new Error('Email ou mot de passe incorrect');
    }
};

export const logout = async () => {
    await removeItem(USER_KEY);
};

export const getCurrentUser = async () => {
    return await getItem(USER_KEY);
};
