import { useState, useCallback } from 'react';
import mediBotService from '../services/medibot';

export const useMediBot = () => {
    const [messages, setMessages] = useState([
        {
            id: Date.now(),
            text: "Bonjour ! Je suis MediBot, votre assistant médical virtuel. Comment puis-je vous aider aujourd'hui ? 😊",
            sender: 'bot',
            timestamp: new Date(),
        }
    ]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isTyping, setIsTyping] = useState(false);

    const sendMessage = useCallback(async (userMessage) => {
        setLoading(true);
        setError(null);

        // Ajouter le message utilisateur
        const userMsg = {
            id: Date.now(),
            text: userMessage,
            sender: 'user',
            timestamp: new Date(),
        };
        setMessages(prev => [...prev, userMsg]);

        try {
            // Simuler "le bot est en train d'écrire"
            setIsTyping(true);

            // Appel API
            const response = await mediBotService.sendMessage(userMessage);

            // Petit délai pour l'effet naturel
            await new Promise(resolve => setTimeout(resolve, 500));

            // Ajouter la réponse du bot
            const botMsg = {
                id: Date.now() + 1,
                text: response.response_text,
                sender: 'bot',
                timestamp: new Date(),
                intent: response.intent,
                triage: response.triage,
            };
            setMessages(prev => [...prev, botMsg]);

            return response;
        } catch (err) {
            setError(err.message);

            // Message d'erreur du bot
            const errorMsg = {
                id: Date.now() + 1,
                text: 'Désolé, je rencontre des difficultés. Réessayez plus tard.',
                sender: 'bot',
                timestamp: new Date(),
                isError: true,
            };
            setMessages(prev => [...prev, errorMsg]);

            throw err;
        } finally {
            setIsTyping(false);
            setLoading(false);
        }
    }, []);

    const clearMessages = useCallback(() => {
        setMessages([]);
        setError(null);
    }, []);

    return {
        messages,
        loading,
        error,
        isTyping,
        sendMessage,
        clearMessages,
    };
};
