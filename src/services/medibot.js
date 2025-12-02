import axios from 'axios';

const API_BASE_URL = 'https://medibot-project-50583167a92e.herokuapp.com';

class MediBotService {
    async sendMessage(message) {
        try {
            const response = await axios.post(
                `${API_BASE_URL}/chat`,
                { message },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    timeout: 30000,
                }
            );

            return response.data;
        } catch (error) {
            console.error('MediBot API Error:', error);

            if (error.response) {
                throw new Error(
                    error.response.data?.detail ||
                    'Erreur lors de la communication avec le chatbot'
                );
            } else if (error.request) {
                throw new Error('Impossible de contacter le serveur. Vérifiez votre connexion.');
            } else {
                throw new Error('Une erreur inattendue s\'est produite.');
            }
        }
    }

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
