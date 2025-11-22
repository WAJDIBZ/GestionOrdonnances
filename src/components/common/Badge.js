import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const Badge = ({ status }) => {
    const getStatusConfig = (status) => {
        switch (status) {
            case 'en_attente':
                return { label: 'En attente', colors: ['#FF9800', '#F57C00'] };
            case 'en_preparation':
                return { label: 'En préparation', colors: ['#2196F3', '#1976D2'] };
            case 'prete':
                return { label: 'Prête', colors: ['#4CAF50', '#388E3C'] };
            default:
                return { label: status, colors: ['#9E9E9E', '#616161'] };
        }
    };

    const config = getStatusConfig(status);

    return (
        <LinearGradient
            colors={config.colors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.badge}
        >
            <Text style={styles.text}>{config.label}</Text>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        alignSelf: 'flex-start',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    text: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
});

export default Badge;
