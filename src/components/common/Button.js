import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS, GRADIENTS, BORDER_RADIUS } from '../../theme/colors';

const Button = ({ 
    title, 
    onPress, 
    variant = 'primary', 
    size = 'medium',
    style, 
    textStyle, 
    loading = false,
    disabled = false,
    icon,
    iconPosition = 'left'
}) => {
    const getColors = () => {
        if (disabled) return ['#4a4a5a', '#3a3a4a'];
        switch (variant) {
            case 'danger':
                return GRADIENTS.danger;
            case 'secondary':
                return ['rgba(255,255,255,0.15)', 'rgba(255,255,255,0.08)'];
            case 'success':
                return GRADIENTS.success;
            case 'warning':
                return GRADIENTS.warning;
            case 'gold':
                return GRADIENTS.gold;
            case 'outline':
                return ['transparent', 'transparent'];
            default:
                return GRADIENTS.primary;
        }
    };

    const getSizeStyles = () => {
        switch (size) {
            case 'small':
                return { paddingVertical: 10, paddingHorizontal: 16 };
            case 'large':
                return { paddingVertical: 18, paddingHorizontal: 32 };
            default:
                return { paddingVertical: 14, paddingHorizontal: 24 };
        }
    };

    const getTextSize = () => {
        switch (size) {
            case 'small':
                return { fontSize: 13 };
            case 'large':
                return { fontSize: 18 };
            default:
                return { fontSize: 15 };
        }
    };

    const isOutline = variant === 'outline';
    const glowColor = variant === 'primary' ? COLORS.primary.main : 
                      variant === 'success' ? COLORS.status.success.main :
                      variant === 'gold' ? COLORS.accent.gold : null;

    return (
        <TouchableOpacity 
            onPress={onPress} 
            activeOpacity={0.85} 
            disabled={loading || disabled}
            style={[
                glowColor && !disabled && SHADOWS.glow(glowColor),
                { borderRadius: BORDER_RADIUS.full },
                style
            ]}
        >
            <LinearGradient
                colors={getColors()}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[
                    styles.button, 
                    getSizeStyles(),
                    isOutline && styles.outline,
                    disabled && styles.disabled,
                ]}
            >
                {loading ? (
                    <ActivityIndicator color="#fff" size="small" />
                ) : (
                    <View style={styles.content}>
                        {icon && iconPosition === 'left' && (
                            <Text style={[styles.icon, { marginRight: 8 }]}>{icon}</Text>
                        )}
                        <Text style={[
                            styles.text, 
                            getTextSize(),
                            isOutline && styles.outlineText,
                            textStyle
                        ]}>
                            {title}
                        </Text>
                        {icon && iconPosition === 'right' && (
                            <Text style={[styles.icon, { marginLeft: 8 }]}>{icon}</Text>
                        )}
                    </View>
                )}
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        borderRadius: BORDER_RADIUS.full,
        alignItems: 'center',
        justifyContent: 'center',
        ...SHADOWS.medium,
    },
    outline: {
        borderWidth: 2,
        borderColor: COLORS.primary.main,
        backgroundColor: 'transparent',
    },
    disabled: {
        opacity: 0.6,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: '#fff',
        fontWeight: '700',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    outlineText: {
        color: COLORS.primary.main,
    },
    icon: {
        fontSize: 16,
    },
});

export default Button;
