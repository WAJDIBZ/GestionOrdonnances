import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';

const Button = ({ title, onPress, variant = 'primary', style, textStyle, loading = false }) => {
    const getColors = () => {
        if (variant === 'danger') return ['#FF5252', '#D32F2F'];
        if (variant === 'secondary') return ['#757575', '#424242'];
        return ['#4c669f', '#3b5998', '#192f6a']; // Primary
    };

    return (
        <MotiView
            from={{ scale: 1 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring' }}
            whileTap={{ scale: 0.95 }}
        >
            <TouchableOpacity onPress={onPress} activeOpacity={0.9} disabled={loading}>
                <LinearGradient
                    colors={getColors()}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.button, style]}
                >
                    {loading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={[styles.text, textStyle]}>{title}</Text>
                    )}
                </LinearGradient>
            </TouchableOpacity>
        </MotiView>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 15,
        paddingHorizontal: 25,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.30,
        shadowRadius: 4.65,
        elevation: 8,
    },
    text: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
});

export default Button;
