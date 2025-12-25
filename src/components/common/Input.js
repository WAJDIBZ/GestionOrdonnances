import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { COLORS, SHADOWS, BORDER_RADIUS } from '../../theme/colors';

const Input = ({ 
    label, 
    value, 
    onChangeText, 
    placeholder, 
    secureTextEntry, 
    multiline, 
    keyboardType, 
    style, 
    inputStyle, 
    labelStyle, 
    placeholderTextColor = "rgba(255,255,255,0.4)",
    error,
    icon,
    rightIcon,
    onRightIconPress,
    variant = 'default'
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const animatedBorder = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(animatedBorder, {
            toValue: isFocused ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [isFocused]);

    const borderColor = animatedBorder.interpolate({
        inputRange: [0, 1],
        outputRange: [COLORS.background.glassBorder, COLORS.primary.main],
    });

    const isPassword = secureTextEntry;
    const actualSecureEntry = isPassword && !showPassword;

    return (
        <View style={[styles.container, style]}>
            {label && (
                <Text style={[
                    styles.label, 
                    isFocused && styles.labelFocused,
                    error && styles.labelError,
                    labelStyle
                ]}>
                    {label}
                </Text>
            )}
            <Animated.View style={[
                styles.inputWrapper,
                { borderColor },
                isFocused && styles.inputWrapperFocused,
                error && styles.inputWrapperError,
            ]}>
                {icon && <Text style={styles.icon}>{icon}</Text>}
                <TextInput
                    style={[
                        styles.input,
                        multiline && styles.multiline,
                        icon && { paddingLeft: 0 },
                        inputStyle
                    ]}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor={placeholderTextColor}
                    secureTextEntry={actualSecureEntry}
                    multiline={multiline}
                    keyboardType={keyboardType}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                />
                {isPassword && (
                    <TouchableOpacity 
                        onPress={() => setShowPassword(!showPassword)}
                        style={styles.eyeButton}
                    >
                        <Text style={styles.eyeIcon}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
                    </TouchableOpacity>
                )}
                {rightIcon && !isPassword && (
                    <TouchableOpacity onPress={onRightIconPress} style={styles.rightIconBtn}>
                        <Text style={styles.rightIcon}>{rightIcon}</Text>
                    </TouchableOpacity>
                )}
            </Animated.View>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
    },
    label: {
        marginBottom: 10,
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.text.secondary,
        marginLeft: 4,
        letterSpacing: 0.3,
    },
    labelFocused: {
        color: COLORS.primary.main,
    },
    labelError: {
        color: COLORS.status.error.main,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.25)',
        borderRadius: BORDER_RADIUS.lg,
        borderWidth: 1.5,
        borderColor: COLORS.background.glassBorder,
        paddingHorizontal: 16,
        ...SHADOWS.small,
    },
    inputWrapperFocused: {
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        ...SHADOWS.glow(COLORS.primary.main),
    },
    inputWrapperError: {
        borderColor: COLORS.status.error.main,
    },
    icon: {
        fontSize: 18,
        marginRight: 12,
    },
    input: {
        flex: 1,
        paddingVertical: 14,
        fontSize: 16,
        color: COLORS.text.primary,
    },
    multiline: {
        height: 100,
        textAlignVertical: 'top',
        paddingTop: 14,
    },
    eyeButton: {
        padding: 8,
        marginLeft: 8,
    },
    eyeIcon: {
        fontSize: 18,
    },
    rightIconBtn: {
        padding: 8,
        marginLeft: 8,
    },
    rightIcon: {
        fontSize: 18,
    },
    errorText: {
        color: COLORS.status.error.main,
        fontSize: 12,
        marginTop: 6,
        marginLeft: 4,
    },
});

export default Input;
