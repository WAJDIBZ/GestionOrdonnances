import axios from 'axios';

const API_BASE_URL = 'https://medibot-project-50583167a92e.herokuapp.com';

class MediBotService {
    /**
     * Envoyer un message au chatbot
     * @param {string} message - Message utilisateur
     * @returns {Promise<Object>} Réponse du chatbot
     */
    async sendMessage(message) {
        try {
            const response = await axios.post(
                `${API_BASE_URL}/chat`,
                { message },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    timeout: 30000, // 30 secondes
                }
            );

            return response.data;
        } catch (error) {
            console.error('MediBot API Error:', error);

            if (error.response) {
                // Erreur serveur (4xx, 5xx)
                throw new Error(
                    error.response.data?.detail ||
                    'Erreur lors de la communication avec le chatbot'
                );
            } else if (error.request) {
                // Pas de réponse reçue
                throw new Error('Impossible de contacter le serveur. Vérifiez votre connexion.');
            } else {
                // Autre erreur
                throw new Error('Une erreur inattendue s\'est produite.');
            }
        }
    }

    /**
     * Classifier l'intention d'un message
     * @param {string} text - Texte à analyser
     */
    async classifyIntent(text) {
        try {
            const response = await axios.post(
                `${API_BASE_URL}/nlp/intent`,
                { text },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    timeout: 30000,
                }
            );
            return response.data;
        } catch (error) {
            console.error('Intent Classification Error:', error);
            throw new Error('Erreur lors de la classification du message');
        }
    }

    /**
     * Effectuer un triage médical
     * @param {string} text - Description symptômes
     * @param {number|null} age - Âge du patient (optionnel)
     */
    async performTriage(text, age = null) {
        try {
            const response = await axios.post(
                `${API_BASE_URL}/triage`,
                { text, age },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    timeout: 30000,
                }
            );
            return response.data;
        } catch (error) {
            console.error('Triage Error:', error);
            throw new Error('Erreur lors du triage médical');
        }
    }
}

export default new MediBotService();
