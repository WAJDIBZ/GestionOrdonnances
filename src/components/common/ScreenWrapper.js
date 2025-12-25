import React from 'react';
import { View, StyleSheet, Dimensions, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { COLORS } from '../../theme/colors';

const { height, width } = Dimensions.get('window');

const ScreenWrapper = ({ children, style, variant = 'default' }) => {
    const getGradient = () => {
        switch (variant) {
            case 'alt':
                return COLORS.background.gradientAlt;
            default:
                return COLORS.background.gradient;
        }
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={getGradient()}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.background}
            />
            <View style={styles.meshOverlay} />
            <SafeAreaView style={[styles.safeArea, style]}>
                {children}
            </SafeAreaView>
            <StatusBar style="light" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        height: height,
    },
    meshOverlay: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        height: height,
        backgroundColor: 'transparent',
        opacity: 0.03,
    },
    safeArea: {
        flex: 1,
        padding: 20,
        paddingTop: Platform.OS === 'android' ? 45 : 0,
    },
});

export default ScreenWrapper;
