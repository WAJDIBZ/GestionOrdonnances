import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';

const ChatMessage = ({ message, index }) => {
    const isUser = message.sender === 'user';
    const isError = message.isError;

    const formatTime = (date) => {
        const d = new Date(date);
        return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
    };

    const renderFormattedText = (text) => {
        if (isUser) {
            return (
                <Text style={[styles.messageText, styles.userText]}>
                    {text}
                </Text>
            );
        }

        // Remplacer les \n littéraux par de vrais sauts de ligne
        const processedText = text.replace(/\\n/g, '\n');

        // Diviser par lignes pour traiter les paragraphes
        const lines = processedText.split('\n');

        return lines.map((line, lineIndex) => {
            const trimmedLine = line.trim();
            if (!trimmedLine) return <View key={lineIndex} style={{ height: 8 }} />;

            // Traitement spécial pour le niveau d'urgence (FR et EN)
            const lowerLine = trimmedLine.toLowerCase();
            if (lowerLine.includes("niveau d'urgence") || lowerLine.includes("urgency level")) {
                const urgencyLevel = trimmedLine.split(':')[1]?.trim().replace(/\*\*/g, '') || '';
                let urgencyColor = '#4CAF50'; // Vert (Faible/Low)

                const upperLevel = urgencyLevel.toUpperCase();
                if (upperLevel.includes('MOYEN') || upperLevel.includes('MEDIUM')) urgencyColor = '#FF9800'; // Orange
                if (upperLevel.includes('ÉLEVÉ') || upperLevel.includes('ELEVE') || upperLevel.includes('HAUT') || upperLevel.includes('HIGH')) urgencyColor = '#FF3B30'; // Rouge

                return (
                    <MotiView
                        key={lineIndex}
                        from={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', delay: 200 }}
                        style={[styles.urgencyContainer, { borderColor: urgencyColor, backgroundColor: urgencyColor + '20' }]}
                    >
                        <Text style={[styles.urgencyLabel, { color: urgencyColor }]}>
                            {lowerLine.includes("urgency") ? "URGENCY LEVEL" : "NIVEAU D'URGENCE"}
                        </Text>
                        <Text style={[styles.urgencyValue, { color: urgencyColor }]}>{urgencyLevel}</Text>
                    </MotiView>
                );
            }

            // Traitement pour le disclaimer (commence par ℹ️)
            if (trimmedLine.startsWith('ℹ️')) {
                return (
                    <Text key={lineIndex} style={styles.disclaimerText}>
                        {trimmedLine}
                    </Text>
                );
            }

            // Traitement du texte standard avec gras (**text**)
            const parts = line.split(/(\*\*.*?\*\*)/g);
            return (
                <Text key={lineIndex} style={[styles.messageText, styles.botText, { marginBottom: 4 }]}>
                    {parts.map((part, partIndex) => {
                        if (part.startsWith('**') && part.endsWith('**')) {
                            return <Text key={partIndex} style={{ fontWeight: 'bold', color: '#FFF' }}>{part.slice(2, -2)}</Text>;
                        }
                        return part;
                    })}
                </Text>
            );
        });
    };

    return (
        <MotiView
            from={{ opacity: 0, translateY: 20, scale: 0.9 }}
            animate={{ opacity: 1, translateY: 0, scale: 1 }}
            transition={{
                type: 'spring',
                delay: index * 50,
                damping: 15,
            }}
            style={[
                styles.messageContainer,
                isUser ? styles.userMessageContainer : styles.botMessageContainer
            ]}
        >
            <View style={[
                styles.messageBubble,
                isUser ? styles.userBubble : styles.botBubble,
                isError && styles.errorBubble,
            ]}>
                {!isUser && (
                    <LinearGradient
                        colors={isError ? ['#ff6b6b', '#ee5a6f'] : ['rgba(102, 126, 234, 0.15)', 'rgba(118, 75, 162, 0.15)']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={StyleSheet.absoluteFill}
                    />
                )}

                {renderFormattedText(message.text)}

                {/* Badge d'urgence (Legacy support pour l'objet triage direct) */}
                {message.triage?.urgence === 2 && !message.text.includes("Niveau d'urgence") && (
                    <MotiView
                        from={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', delay: 300 }}
                        style={styles.urgencyBadge}
                    >
                        <LinearGradient
                            colors={['#ff3b30', '#ff6b6b']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.urgencyGradient}
                        >
                            <Text style={styles.urgencyText}>⚠️ Urgence</Text>
                        </LinearGradient>
                    </MotiView>
                )}

                {/* Timestamp */}
                <Text style={[
                    styles.timestamp,
                    isUser ? styles.userTimestamp : styles.botTimestamp
                ]}>
                    {formatTime(message.timestamp)}
                </Text>
            </View>
        </MotiView>
    );
};

const styles = StyleSheet.create({
    messageContainer: {
        marginVertical: 6,
        maxWidth: '85%',
    },
    userMessageContainer: {
        alignSelf: 'flex-end',
        alignItems: 'flex-end',
    },
    botMessageContainer: {
        alignSelf: 'flex-start',
        alignItems: 'flex-start',
    },
    messageBubble: {
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 12,
        position: 'relative',
        overflow: 'hidden',
    },
    userBubble: {
        backgroundColor: '#667eea',
        borderBottomRightRadius: 4,
    },
    botBubble: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderBottomLeftRadius: 4,
    },
    errorBubble: {
        borderColor: 'rgba(255, 107, 107, 0.5)',
    },
    messageText: {
        fontSize: 16,
        lineHeight: 24,
    },
    userText: {
        color: '#FFFFFF',
    },
    botText: {
        color: 'rgba(255, 255, 255, 0.9)',
    },
    timestamp: {
        fontSize: 11,
        marginTop: 6,
        opacity: 0.6,
    },
    userTimestamp: {
        color: '#FFFFFF',
        textAlign: 'right',
    },
    botTimestamp: {
        color: '#FFFFFF',
        textAlign: 'left',
    },
    urgencyContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        marginVertical: 12,
        width: '100%',
    },
    urgencyLabel: {
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    urgencyValue: {
        fontSize: 14,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    disclaimerText: {
        fontSize: 12,
        fontStyle: 'italic',
        color: 'rgba(255, 255, 255, 0.5)',
        marginTop: 12,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.1)',
        paddingTop: 8,
    },
    urgencyBadge: {
        marginTop: 10,
        borderRadius: 12,
        overflow: 'hidden',
        alignSelf: 'flex-start',
    },
    urgencyGradient: {
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    urgencyText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: 'bold',
    },
});

export default ChatMessage;
