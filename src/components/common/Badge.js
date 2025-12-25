import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS, BORDER_RADIUS, GRADIENTS } from '../../theme/colors';

const Badge = ({ status, size = 'medium', variant = 'gradient' }) => {
    const getStatusConfig = (status) => {
        switch (status) {
            case 'en_attente':
                return { 
                    label: 'En attente', 
                    colors: GRADIENTS.warning,
                    icon: '⏳',
                    bgColor: COLORS.status.warning.bg,
                    borderColor: COLORS.status.warning.border,
                };
            case 'en_preparation':
                return { 
                    label: 'En préparation', 
                    colors: GRADIENTS.info,
                    icon: '🔄',
                    bgColor: COLORS.status.info.bg,
                    borderColor: COLORS.status.info.border,
                };
            case 'prete':
                return { 
                    label: 'Prête', 
                    colors: GRADIENTS.success,
                    icon: '✅',
                    bgColor: COLORS.status.success.bg,
                    borderColor: COLORS.status.success.border,
                };
            case 'livree':
                return { 
                    label: 'Livrée', 
                    colors: ['#9f7aea', '#b794f4'],
                    icon: '📦',
                    bgColor: 'rgba(159, 122, 234, 0.15)',
                    borderColor: 'rgba(159, 122, 234, 0.4)',
                };
            case 'annulee':
                return { 
                    label: 'Annulée', 
                    colors: GRADIENTS.danger,
                    icon: '❌',
                    bgColor: COLORS.status.error.bg,
                    borderColor: COLORS.status.error.border,
                };
            default:
                return { 
                    label: status, 
                    colors: ['#6b7280', '#4b5563'],
                    icon: '•',
                    bgColor: 'rgba(107, 114, 128, 0.15)',
                    borderColor: 'rgba(107, 114, 128, 0.4)',
                };
        }
    };

    const config = getStatusConfig(status);

    const getSizeStyles = () => {
        switch (size) {
            case 'small':
                return { 
                    badge: { paddingHorizontal: 8, paddingVertical: 4 },
                    text: { fontSize: 10 },
                    icon: { fontSize: 10 }
                };
            case 'large':
                return { 
                    badge: { paddingHorizontal: 16, paddingVertical: 10 },
                    text: { fontSize: 14 },
                    icon: { fontSize: 14 }
                };
            default:
                return { 
                    badge: { paddingHorizontal: 12, paddingVertical: 6 },
                    text: { fontSize: 11 },
                    icon: { fontSize: 11 }
                };
        }
    };

    const sizeStyles = getSizeStyles();

    if (variant === 'soft') {
        return (
            <View style={[
                styles.softBadge, 
                sizeStyles.badge,
                { backgroundColor: config.bgColor, borderColor: config.borderColor }
            ]}>
                <Text style={[styles.icon, sizeStyles.icon]}>{config.icon}</Text>
                <Text style={[styles.softText, sizeStyles.text, { color: config.colors[0] }]}>
                    {config.label}
                </Text>
            </View>
        );
    }

    return (
        <LinearGradient
            colors={config.colors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.badge, sizeStyles.badge]}
        >
            <Text style={[styles.icon, sizeStyles.icon]}>{config.icon}</Text>
            <Text style={[styles.text, sizeStyles.text]}>{config.label}</Text>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: BORDER_RADIUS.full,
        alignSelf: 'flex-start',
        ...SHADOWS.small,
    },
    softBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: BORDER_RADIUS.full,
        alignSelf: 'flex-start',
        borderWidth: 1,
    },
    icon: {
        marginRight: 4,
    },
    text: {
        color: '#fff',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    softText: {
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
});

export default Badge;
