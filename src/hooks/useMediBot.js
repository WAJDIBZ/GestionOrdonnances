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

        const userMsg = {
            id: Date.now(),
            text: userMessage,
            sender: 'user',
            timestamp: new Date(),
        };
        setMessages(prev => [...prev, userMsg]);

        try {
            setIsTyping(true);
            const response = await mediBotService.sendMessage(userMessage);
            await new Promise(resolve => setTimeout(resolve, 500));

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

            const errorMsg = {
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
