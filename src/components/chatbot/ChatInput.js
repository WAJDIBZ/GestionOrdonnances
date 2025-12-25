import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Platform, Text } from 'react-native';
import { MotiView } from '../common/MotiWrapper';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS, GRADIENTS, BORDER_RADIUS } from '../../theme/colors';

const ChatInput = ({ value, onChangeText, onSend, disabled }) => {
    const handleSend = () => {
        if (value.trim() && !disabled) {
            onSend();
        }
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['rgba(15, 12, 41, 0.95)', 'rgba(15, 12, 41, 0.8)']}
                style={styles.containerGradient}
            >
                <View style={styles.inputWrapper}>
                    <LinearGradient
                        colors={[COLORS.background.glass, 'rgba(102, 126, 234, 0.1)']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={StyleSheet.absoluteFill}
                        pointerEvents="none"
                    />

                    <View style={styles.inputIcon}>
                        <Text style={styles.inputIconText}>💬</Text>
                    </View>

                    <TextInput
                        style={styles.input}
                        value={value}
                        onChangeText={onChangeText}
                        placeholder="Décrivez vos symptômes..."
                        placeholderTextColor={COLORS.text.muted}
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
                                colors={GRADIENTS.primary}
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
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderTopWidth: 1,
        borderTopColor: COLORS.background.glassBorder,
    },
    containerGradient: {
        paddingHorizontal: 16,
        paddingVertical: 14,
        paddingBottom: Platform.OS === 'ios' ? 34 : 14,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        backgroundColor: COLORS.background.glass,
        borderRadius: BORDER_RADIUS.full,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
        paddingHorizontal: 6,
        paddingVertical: 6,
        overflow: 'hidden',
        ...SHADOWS.small,
    },
    inputIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(102, 126, 234, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    inputIconText: {
        fontSize: 16,
    },
    input: {
        flex: 1,
        color: COLORS.text.primary,
        fontSize: 16,
        maxHeight: 100,
        paddingVertical: 8,
        paddingRight: 8,
    },
    sendButtonContainer: {
        marginLeft: 4,
    },
    sendButton: {
        width: 46,
        height: 46,
        borderRadius: 23,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.medium,
    },
    sendIcon: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
    },
});

export default ChatInput;
