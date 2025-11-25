import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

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
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        type: 'timing',
                        duration: 2000,
                        loop: true,
                    }}
                    style={styles.buttonContainer}
                >
                    <LinearGradient
                        colors={['#667eea', '#764ba2']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.button}
                    >
                        <Text style={styles.icon}>💬</Text>
                    </LinearGradient>

                    {/* Effet de lueur pulsante */}
                    <MotiView
                        animate={{
                            opacity: [0.4, 0.8, 0.4],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            type: 'timing',
                            duration: 2000,
                            loop: true,
                        }}
                        style={styles.glow}
                    />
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
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        shadowColor: '#667eea',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 12,
    },
    icon: {
        fontSize: 28,
    },
    glow: {
        position: 'absolute',
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: 'rgba(102, 126, 234, 0.4)',
        zIndex: -1,
    },
});

export default FloatingChatButton;
