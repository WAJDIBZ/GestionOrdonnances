import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MotiView } from '../common/MotiWrapper';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS, GRADIENTS, BORDER_RADIUS } from '../../theme/colors';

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

        const processedText = text.replace(/\\n/g, '\n');

        const lines = processedText.split('\n');

        return lines.map((line, lineIndex) => {
            const trimmedLine = line.trim();
            if (!trimmedLine) return <View key={lineIndex} style={{ height: 8 }} />;

            const lowerLine = trimmedLine.toLowerCase();
            if (lowerLine.includes("niveau d'urgence") || lowerLine.includes("urgency level")) {
                const urgencyLevel = trimmedLine.split(':')[1]?.trim().replace(/\*\*/g, '') || '';
                let urgencyColor = '#4CAF50';

                const upperLevel = urgencyLevel.toUpperCase();
                if (upperLevel.includes('MOYEN') || upperLevel.includes('MEDIUM')) urgencyColor = '#FF9800';
                if (upperLevel.includes('ÉLEVÉ') || upperLevel.includes('ELEVE') || upperLevel.includes('HAUT') || upperLevel.includes('HIGH')) urgencyColor = '#FF3B30';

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

            if (trimmedLine.startsWith('ℹ️')) {
                return (
                    <Text key={lineIndex} style={styles.disclaimerText}>
                        {trimmedLine}
                    </Text>
                );
            }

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
        marginVertical: 8,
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
        borderRadius: BORDER_RADIUS.xl,
        paddingHorizontal: 18,
        paddingVertical: 14,
        position: 'relative',
        overflow: 'hidden',
    },
    userBubble: {
        backgroundColor: COLORS.primary.main,
        borderBottomRightRadius: 6,
        ...SHADOWS.medium,
    },
    botBubble: {
        backgroundColor: COLORS.background.glass,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
        borderBottomLeftRadius: 6,
    },
    errorBubble: {
        borderColor: COLORS.status.error.border,
        backgroundColor: COLORS.status.error.bg,
    },
    messageText: {
        fontSize: 16,
        lineHeight: 24,
    },
    userText: {
        color: '#FFFFFF',
    },
    botText: {
        color: COLORS.text.primary,
    },
    timestamp: {
        fontSize: 11,
        marginTop: 8,
        fontWeight: '500',
    },
    userTimestamp: {
        color: COLORS.text.muted,
        textAlign: 'right',
    },
    botTimestamp: {
        color: COLORS.text.muted,
        textAlign: 'left',
    },
    urgencyContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 14,
        borderRadius: BORDER_RADIUS.lg,
        borderWidth: 1,
        marginVertical: 12,
        width: '100%',
    },
    urgencyLabel: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    urgencyValue: {
        fontSize: 14,
        fontWeight: '800',
        textTransform: 'uppercase',
    },
    disclaimerText: {
        fontSize: 12,
        fontStyle: 'italic',
        color: COLORS.text.muted,
        marginTop: 14,
        borderTopWidth: 1,
        borderTopColor: COLORS.background.glassBorder,
        paddingTop: 10,
    },
    urgencyBadge: {
        marginTop: 12,
        borderRadius: BORDER_RADIUS.lg,
        overflow: 'hidden',
        alignSelf: 'flex-start',
    },
    urgencyGradient: {
        paddingHorizontal: 14,
        paddingVertical: 8,
    },
    urgencyText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
});

export default ChatMessage;
