import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Platform, Text } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';

const ChatInput = ({ value, onChangeText, onSend, disabled }) => {
    const handleSend = () => {
        if (value.trim() && !disabled) {
            onSend();
        }
    };

    return (
        <View style={styles.container}>
            {/* Glassmorphism background */}
            <View style={styles.inputWrapper}>
                <LinearGradient
                    colors={['rgba(102, 126, 234, 0.2)', 'rgba(118, 75, 162, 0.2)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={StyleSheet.absoluteFill}
                    pointerEvents="none"
                />

                <TextInput
                    style={styles.input}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder="Décrivez vos symptômes..."
                    placeholderTextColor="rgba(255, 255, 255, 0.5)"
                    multiline
                    maxLength={500}
                    editable={!disabled}
                    onSubmitEditing={handleSend}
                />

                <TouchableOpacity
                    onPress={handleSend}
                    disabled={disabled || !value.trim()}
                    activeOpacity={0.7}
                >
                    <MotiView
                        animate={{
                            scale: (!disabled && value.trim()) ? 1 : 0.9,
                            opacity: (!disabled && value.trim()) ? 1 : 0.5,
                        }}
                        transition={{ type: 'timing', duration: 200 }}
                        style={styles.sendButtonContainer}
                    >
                        <LinearGradient
                            colors={['#667eea', '#764ba2']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.sendButton}
                        >
                            <MotiView
                                animate={{
                                    rotate: disabled ? '360deg' : '0deg',
                                }}
                                transition={{
                                    type: 'timing',
                                    duration: 1000,
                                    loop: disabled,
                                }}
                            >
                                <Text style={styles.sendIcon}>➤</Text>
                            </MotiView>
                        </LinearGradient>
                    </MotiView>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingBottom: Platform.OS === 'ios' ? 32 : 12,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 25,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        overflow: 'hidden',
    },
    input: {
        flex: 1,
        color: '#FFFFFF',
        fontSize: 16,
        maxHeight: 100,
        paddingVertical: 8,
        paddingRight: 8,
    },
    sendButtonContainer: {
        marginLeft: 8,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#667eea',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    sendIcon: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
    },
});

export default ChatInput;
