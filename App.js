import './global.css';
import 'react-native-reanimated';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { MedicamentProvider } from './src/context/MedicamentContext';
import { OrdonnanceProvider } from './src/context/OrdonnanceContext';
import { CommandeProvider } from './src/context/CommandeContext';

export default function App() {
    return (
        <SafeAreaProvider>
            <AuthProvider>
                <MedicamentProvider>
                    <OrdonnanceProvider>
                        <CommandeProvider>
                            <AppNavigator />
                            <StatusBar style="auto" />
                        </CommandeProvider>
                    </OrdonnanceProvider>
                </MedicamentProvider>
            </AuthProvider>
        </SafeAreaProvider>
    );
}
