import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MotiView } from '../common/MotiWrapper';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SHADOWS, GRADIENTS } from '../../theme/colors';

const ChatBotCharacter = ({ state = 'idle' }) => {
    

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
            default: 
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
                    colors={[...GRADIENTS.primary, '#f093fb']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.characterGradient}
                >
                    <View style={styles.head}>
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

                    <View style={styles.stethoscope}>
                        <View style={styles.stethoscopeCircle} />
                        <View style={styles.stethoscopeLine} />
                    </View>
                </LinearGradient>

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
        ...SHADOWS.large,
    },
    characterGradient: {
        width: '100%',
        height: '100%',
        borderRadius: 60,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 4,
        borderColor: 'rgba(255, 255, 255, 0.4)',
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
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#fff',
    },
    eyeLeft: {
        marginRight: 18,
    },
    eyeRight: {
        marginLeft: 18,
    },
    mouth: {
        width: 32,
        height: 16,
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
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
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: '#fff',
        borderWidth: 2,
        borderColor: COLORS.primary.main,
    },
    stethoscopeLine: {
        width: 2,
        height: 22,
        backgroundColor: '#fff',
        position: 'absolute',
        top: 14,
        left: 6,
    },
    glow: {
        position: 'absolute',
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: COLORS.primary.main,
        top: -15,
        left: -15,
        zIndex: -1,
    },
});

export default ChatBotCharacter;
