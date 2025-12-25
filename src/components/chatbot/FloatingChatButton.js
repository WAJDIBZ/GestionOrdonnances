import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { MotiView } from '../common/MotiWrapper';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SHADOWS, GRADIENTS } from '../../theme/colors';

const FloatingChatButton = () => {
    const navigation = useNavigation();

    const handlePress = () => {
        navigation.navigate('ChatBot');
    };

    return (
        <MotiView
            from={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', delay: 500 }}
            style={styles.container}
        >
            <TouchableOpacity
                onPress={handlePress}
                activeOpacity={0.8}
            >
                <MotiView
                    animate={{
                        scale: [1, 1.08, 1],
                    }}
                    transition={{
                        type: 'timing',
                        duration: 2500,
                        loop: true,
                    }}
                    style={styles.buttonContainer}
                >
                    <LinearGradient
                        colors={GRADIENTS.primary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.button}
                    >
                        <View style={styles.innerRing}>
                            <Text style={styles.icon}>💬</Text>
                        </View>
                    </LinearGradient>

                    <MotiView
                        animate={{
                            opacity: [0.3, 0.6, 0.3],
                            scale: [1, 1.3, 1],
                        }}
                        transition={{
                            type: 'timing',
                            duration: 2000,
                            loop: true,
                        }}
                        style={styles.glow}
                    />

                    <MotiView
                        animate={{
                            opacity: [0.2, 0.4, 0.2],
                            scale: [1.2, 1.5, 1.2],
                        }}
                        transition={{
                            type: 'timing',
                            duration: 2500,
                            loop: true,
                        }}
                        style={styles.outerGlow}
                    />

                    <View style={styles.badge}>
                        <LinearGradient
                            colors={GRADIENTS.success}
                            style={styles.badgeGradient}
                        >
                            <Text style={styles.badgeText}>AI</Text>
                        </LinearGradient>
                    </View>
                </MotiView>
            </TouchableOpacity>
        </MotiView>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 30,
        right: 20,
        zIndex: 1000,
    },
    buttonContainer: {
        position: 'relative',
    },
    button: {
        width: 68,
        height: 68,
        borderRadius: 34,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.large,
    },
    innerRing: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    icon: {
        fontSize: 28,
    },
    glow: {
        position: 'absolute',
        width: 68,
        height: 68,
        borderRadius: 34,
        backgroundColor: COLORS.primary.main,
        zIndex: -1,
    },
    outerGlow: {
        position: 'absolute',
        width: 68,
        height: 68,
        borderRadius: 34,
        backgroundColor: COLORS.primary.light,
        zIndex: -2,
    },
    badge: {
        position: 'absolute',
        top: -4,
        right: -4,
        borderRadius: 10,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: COLORS.background.dark,
    },
    badgeGradient: {
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    badgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '800',
    },
});

export default FloatingChatButton;
