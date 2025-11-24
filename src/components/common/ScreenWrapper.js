import React from 'react';
import { View, StyleSheet, Dimensions, SafeAreaView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

const { height } = Dimensions.get('window');

const ScreenWrapper = ({ children, style }) => {
    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#0f0c29', '#302b63', '#24243e']} // Premium Dark Theme
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.background}
            />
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
    safeArea: {
        flex: 1,
        padding: 16,
        // Add padding top for Android if needed, but SafeAreaView usually handles it
        paddingTop: Platform.OS === 'android' ? 40 : 0,
    },
});

export default ScreenWrapper;
