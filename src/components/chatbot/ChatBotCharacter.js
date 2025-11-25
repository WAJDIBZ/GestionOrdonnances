import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';

const ChatBotCharacter = ({ state = 'idle' }) => {
    // state peut être: 'idle', 'thinking', 'talking'

    const getAnimationConfig = () => {
        switch (state) {
            case 'thinking':
                return {
                    scale: [1, 1.1, 1],
                    rotate: ['0deg', '5deg', '-5deg', '0deg'],
                };
            case 'talking':
                return {
                    scale: [1, 1.05, 1],
                    translateY: [0, -5, 0],
                };
            default: // idle
                return {
                    scale: [1, 1.02, 1],
                    translateY: [0, -3, 0],
                };
        }
    };

    const animation = getAnimationConfig();

    return (
        <View style={styles.container}>
            <MotiView
                from={{ scale: 0.8, opacity: 0 }}
                animate={{
                    scale: animation.scale,
                    opacity: 1,
                    translateY: animation.translateY,
                    rotate: animation.rotate || '0deg',
                }}
                transition={{
                    type: 'timing',
                    duration: state === 'idle' ? 3000 : 1000,
                    loop: true,
                }}
                style={styles.characterContainer}
            >
                <LinearGradient
                    colors={['#667eea', '#764ba2', '#f093fb']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.characterGradient}
                >
                    {/* Tête du personnage */}
                    <View style={styles.head}>
                        {/* Yeux */}
                        <View style={styles.eyes}>
                            <MotiView
                                animate={{
                                    scaleY: state === 'thinking' ? [1, 0.3, 1] : 1,
                                }}
                                transition={{
                                    type: 'timing',
                                    duration: 300,
                                    loop: state === 'thinking',
                                }}
                                style={[styles.eye, styles.eyeLeft]}
                            />
                            <MotiView
                                animate={{
                                    scaleY: state === 'thinking' ? [1, 0.3, 1] : 1,
                                }}
                                transition={{
                                    type: 'timing',
                                    duration: 300,
                                    loop: state === 'thinking',
                                }}
                                style={[styles.eye, styles.eyeRight]}
                            />
                        </View>

                        {/* Bouche */}
                        <MotiView
                            animate={{
                                scaleX: state === 'talking' ? [1, 1.2, 1] : 1,
                            }}
                            transition={{
                                type: 'timing',
                                duration: 400,
                                loop: state === 'talking',
                            }}
                            style={styles.mouth}
                        />
                    </View>

                    {/* Stéthoscope icon */}
                    <View style={styles.stethoscope}>
                        <View style={styles.stethoscopeCircle} />
                        <View style={styles.stethoscopeLine} />
                    </View>
                </LinearGradient>

                {/* Effet de lueur */}
                <MotiView
                    animate={{
                        opacity: [0.3, 0.6, 0.3],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        type: 'timing',
                        duration: 2000,
                        loop: true,
                    }}
                    style={styles.glow}
                />
            </MotiView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
    },
    characterContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        overflow: 'visible',
        elevation: 10,
        shadowColor: '#667eea',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
    },
    characterGradient: {
        width: '100%',
        height: '100%',
        borderRadius: 60,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 4,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    head: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    eyes: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    eye: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#fff',
    },
    eyeLeft: {
        marginRight: 16,
    },
    eyeRight: {
        marginLeft: 16,
    },
    mouth: {
        width: 30,
        height: 15,
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15,
        borderWidth: 3,
        borderTopWidth: 0,
        borderColor: '#fff',
    },
    stethoscope: {
        position: 'absolute',
        bottom: 15,
        right: 15,
    },
    stethoscopeCircle: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#fff',
        borderWidth: 2,
        borderColor: '#667eea',
    },
    stethoscopeLine: {
        width: 2,
        height: 20,
        backgroundColor: '#fff',
        position: 'absolute',
        top: 12,
        left: 5,
    },
    glow: {
        position: 'absolute',
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: 'rgba(102, 126, 234, 0.3)',
        top: -10,
        left: -10,
        zIndex: -1,
    },
});

export default ChatBotCharacter;
