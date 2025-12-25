import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    TouchableOpacity,
    Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMediBot } from '../hooks/useMediBot';
import { COLORS, SHADOWS, GRADIENTS, BORDER_RADIUS } from '../theme/colors';
import ChatBotCharacter from '../components/chatbot/ChatBotCharacter';
import ChatMessage from '../components/chatbot/ChatMessage';
import ChatInput from '../components/chatbot/ChatInput';

const TypingIndicator = () => {
    const dot1 = useRef(new Animated.Value(0)).current;
    const dot2 = useRef(new Animated.Value(0)).current;
    const dot3 = useRef(new Animated.Value(0)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
        }).start();

        const createBounce = (animValue, delay) => {
            return Animated.loop(
                Animated.sequence([
                    Animated.delay(delay),
                    Animated.timing(animValue, {
                        toValue: -5,
                        duration: 300,
                        useNativeDriver: true,
                    }),
                    Animated.timing(animValue, {
                        toValue: 0,
                        duration: 300,
                        useNativeDriver: true,
                    }),
                ])
            );
        };

        const anim1 = createBounce(dot1, 0);
        const anim2 = createBounce(dot2, 200);
        const anim3 = createBounce(dot3, 400);

        anim1.start();
        anim2.start();
        anim3.start();

        return () => {
            anim1.stop();
            anim2.stop();
            anim3.stop();
        };
    }, []);

    return (
        <Animated.View style={[styles.typingIndicator, { opacity: fadeAnim }]}>
            <View style={styles.typingBubble}>
                <Animated.Text style={[styles.typingDot, { transform: [{ translateY: dot1 }] }]}>●</Animated.Text>
                <Animated.Text style={[styles.typingDot, { transform: [{ translateY: dot2 }] }]}>●</Animated.Text>
                <Animated.Text style={[styles.typingDot, { transform: [{ translateY: dot3 }] }]}>●</Animated.Text>
            </View>
        </Animated.View>
    );
};

const ChatBotScreen = ({ navigation }) => {
    const [inputText, setInputText] = useState('');
    const { messages, loading, isTyping, sendMessage, clearMessages } = useMediBot();
    const flatListRef = useRef(null);
    const insets = useSafeAreaInsets();

    const getCharacterState = () => {
        if (isTyping) return 'thinking';
        if (loading) return 'talking';
        return 'idle';
    };

    const handleSend = async () => {
        if (!inputText.trim() || loading) return;

        const message = inputText.trim();
        setInputText('');

        try {
            await sendMessage(message);
            setTimeout(() => {
                flatListRef.current?.scrollToEnd({ animated: true });
            }, 100);
        } catch (error) {
            console.error('Send error:', error);
        }
    };

    const handleClearChat = () => {
        clearMessages();
    };

    const renderMessage = ({ item, index }) => (
        <ChatMessage message={item} index={index} />
    );

    const renderHeader = () => (
        <View style={styles.header}>
            <View style={styles.headerGlow}>
                <ChatBotCharacter state={getCharacterState()} />
            </View>
            <Text style={styles.headerTitle}>MediBot Assistant</Text>
            <Text style={styles.headerSubtitle}>
                Parlez-moi de vos symptômes
            </Text>
            <View style={styles.headerBadges}>
                <View style={styles.headerBadge}>
                    <Text style={styles.badgeIcon}>🤖</Text>
                    <Text style={styles.badgeText}>IA Médicale</Text>
                </View>
                <View style={styles.headerBadge}>
                    <Text style={styles.badgeIcon}>🔒</Text>
                    <Text style={styles.badgeText}>Confidentiel</Text>
                </View>
            </View>
        </View>
    );

    return (
        <LinearGradient
            colors={GRADIENTS.background}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <View style={[styles.safeArea, { paddingTop: insets.top }]}>
                <LinearGradient
                    colors={['rgba(0, 0, 0, 0.4)', 'rgba(0, 0, 0, 0.2)']}
                    style={styles.topBar}
                >
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <LinearGradient
                            colors={GRADIENTS.primary}
                            style={styles.backButtonGradient}
                        >
                            <Text style={styles.backButtonText}>←</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                    <View style={styles.topBarCenter}>
                        <Text style={styles.topBarTitle}>Assistant Médical</Text>
                        <View style={styles.onlineBadge}>
                            <View style={styles.onlineDot} />
                            <Text style={styles.onlineText}>En ligne</Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        onPress={handleClearChat}
                        style={styles.clearButton}
                    >
                        <View style={styles.clearButtonInner}>
                            <Text style={styles.clearButtonText}>🗑️</Text>
                        </View>
                    </TouchableOpacity>
                </LinearGradient>

                <KeyboardAvoidingView
                    style={styles.chatContainer}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
                >
                    <FlatList
                        ref={flatListRef}
                        data={messages}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={renderMessage}
                        contentContainerStyle={styles.messagesList}
                        ListHeaderComponent={renderHeader}
                        onContentSizeChange={() =>
                            flatListRef.current?.scrollToEnd({ animated: true })
                        }
                        showsVerticalScrollIndicator={false}
                    />

                    {isTyping && <TypingIndicator />}

                    <ChatInput
                        value={inputText}
                        onChangeText={setInputText}
                        onSend={handleSend}
                        disabled={loading}
                    />
                </KeyboardAvoidingView>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.background.glassBorder,
    },
    backButton: {
        borderRadius: BORDER_RADIUS.md,
        overflow: 'hidden',
    },
    backButtonGradient: {
        width: 42,
        height: 42,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: BORDER_RADIUS.md,
    },
    backButtonText: {
        fontSize: 24,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    topBarCenter: {
        alignItems: 'center',
    },
    topBarTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text.primary,
        letterSpacing: -0.3,
    },
    onlineBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    onlineDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.secondary.main,
        marginRight: 6,
    },
    onlineText: {
        fontSize: 12,
        color: COLORS.secondary.main,
        fontWeight: '500',
    },
    clearButton: {
        width: 42,
        height: 42,
        justifyContent: 'center',
        alignItems: 'center',
    },
    clearButtonInner: {
        width: 42,
        height: 42,
        backgroundColor: COLORS.background.glass,
        borderRadius: BORDER_RADIUS.md,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
        justifyContent: 'center',
        alignItems: 'center',
    },
    clearButtonText: {
        fontSize: 20,
    },
    chatContainer: {
        flex: 1,
    },
    messagesList: {
        paddingHorizontal: 16,
        paddingBottom: 20,
    },
    header: {
        alignItems: 'center',
        paddingVertical: 24,
        marginBottom: 20,
    },
    headerGlow: {
        padding: 8,
        borderRadius: 100,
        backgroundColor: 'rgba(102, 126, 234, 0.2)',
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: '800',
        color: COLORS.text.primary,
        marginTop: 16,
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 15,
        color: COLORS.text.secondary,
        marginTop: 6,
    },
    headerBadges: {
        flexDirection: 'row',
        marginTop: 16,
        gap: 12,
    },
    headerBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.background.glass,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: BORDER_RADIUS.full,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
    },
    badgeIcon: {
        fontSize: 14,
        marginRight: 6,
    },
    badgeText: {
        fontSize: 12,
        color: COLORS.text.secondary,
        fontWeight: '600',
    },
    typingIndicator: {
        marginLeft: 16,
        marginBottom: 12,
    },
    typingBubble: {
        flexDirection: 'row',
        backgroundColor: COLORS.background.glass,
        borderRadius: 20,
        paddingHorizontal: 18,
        paddingVertical: 14,
        alignSelf: 'flex-start',
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
        ...SHADOWS.small,
    },
    typingDot: {
        color: COLORS.primary.main,
        fontSize: 14,
        marginHorizontal: 3,
    },
});

export default ChatBotScreen;
