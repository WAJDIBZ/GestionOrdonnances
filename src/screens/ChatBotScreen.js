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
            <ChatBotCharacter state={getCharacterState()} />
            <Text style={styles.headerTitle}>MediBot Assistant</Text>
            <Text style={styles.headerSubtitle}>
                Parlez-moi de vos symptômes
            </Text>
        </View>
    );

    return (
        <LinearGradient
            colors={['#0f0c29', '#302b63', '#24243e']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <View style={[styles.safeArea, { paddingTop: insets.top }]}>
                <View style={styles.topBar}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <Text style={styles.backButtonText}>←</Text>
                    </TouchableOpacity>
                    <Text style={styles.topBarTitle}>Assistant Médical</Text>
                    <TouchableOpacity
                        onPress={handleClearChat}
                        style={styles.clearButton}
                    >
                        <Text style={styles.clearButtonText}>🗑️</Text>
                    </TouchableOpacity>
                </View>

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
        paddingVertical: 12,
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backButtonText: {
        fontSize: 28,
        color: '#FFFFFF',
    },
    topBarTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    clearButton: {
        width: 40,
        height: 40,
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
        paddingVertical: 20,
        marginBottom: 20,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginTop: 12,
    },
    headerSubtitle: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.7)',
        marginTop: 4,
    },
    typingIndicator: {
        marginLeft: 16,
        marginBottom: 12,
    },
    typingBubble: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 12,
        alignSelf: 'flex-start',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    typingDot: {
        color: '#FFFFFF',
        fontSize: 12,
        marginHorizontal: 2,
        opacity: 0.7,
    },
});

export default ChatBotScreen;
