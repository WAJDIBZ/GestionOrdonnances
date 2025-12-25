import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS, BORDER_RADIUS } from '../../theme/colors';

const Card = ({ children, style, variant = 'default', glowColor }) => {
    const getCardStyle = () => {
        switch (variant) {
            case 'elevated':
                return styles.elevated;
            case 'outlined':
                return styles.outlined;
            case 'gradient':
                return styles.gradient;
            default:
                return {};
        }
    };

    if (Platform.OS === 'web') {
        return (
            <View style={[styles.cardWeb, getCardStyle(), style]}>
                {children}
            </View>
        );
    }

    if (variant === 'gradient') {
        return (
            <View style={[styles.container, styles.elevated, glowColor && SHADOWS.glow(glowColor), style]}>
                <LinearGradient
                    colors={['rgba(102, 126, 234, 0.15)', 'rgba(118, 75, 162, 0.08)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradientBg}
                >
                    {children}
                </LinearGradient>
            </View>
        );
    }

    return (
        <View style={[styles.container, getCardStyle(), glowColor && SHADOWS.glow(glowColor), style]}>
            <BlurView intensity={25} tint="dark" style={styles.blur}>
                {children}
            </BlurView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: BORDER_RADIUS.xl,
        overflow: 'hidden',
        marginBottom: 16,
        backgroundColor: COLORS.background.card,
        borderColor: COLORS.background.glassBorder,
        borderWidth: 1,
        ...SHADOWS.medium,
    },
    elevated: {
        backgroundColor: COLORS.background.cardHover,
        borderColor: 'rgba(255, 255, 255, 0.25)',
        ...SHADOWS.large,
    },
    outlined: {
        backgroundColor: 'transparent',
        borderColor: COLORS.primary.main,
        borderWidth: 1.5,
    },
    gradient: {
        borderColor: 'rgba(102, 126, 234, 0.3)',
    },
    gradientBg: {
        padding: 20,
        borderRadius: BORDER_RADIUS.xl,
    },
    blur: {
        padding: 20,
        width: '100%',
    },
    innerContent: {
        padding: 20,
    },
    cardWeb: {
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: BORDER_RADIUS.xl,
        padding: 20,
        marginBottom: 16,
        backdropFilter: 'blur(20px)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.18)',
        ...SHADOWS.medium,
    },
});

export default Card;
