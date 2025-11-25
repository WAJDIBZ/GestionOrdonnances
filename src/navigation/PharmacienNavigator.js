import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PharmacienHomeScreen from '../screens/pharmacien/PharmacienHomeScreen';
import PharmacienCommandeDetailScreen from '../screens/pharmacien/PharmacienCommandeDetailScreen';
import MedicamentListScreen from '../screens/pharmacien/MedicamentListScreen';
import MedicamentFormScreen from '../screens/pharmacien/MedicamentFormScreen';
import ChatBotScreen from '../screens/ChatBotScreen';

const Stack = createNativeStackNavigator();

const PharmacienNavigator = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: '#2E7D32' },
                headerTintColor: '#fff',
                headerTitleStyle: { fontWeight: 'bold' },
            }}
        >
            <Stack.Screen
                name="PharmacienHome"
                component={PharmacienHomeScreen}
                options={{ title: 'Commandes Reçues' }}
            />
            <Stack.Screen
                name="PharmacienCommandeDetail"
                component={PharmacienCommandeDetailScreen}
                options={{ title: 'Traiter Commande' }}
            />
            <Stack.Screen
                name="MedicamentList"
                component={MedicamentListScreen}
                options={{ title: 'Stock Médicaments' }}
            />
            <Stack.Screen
                name="MedicamentForm"
                component={MedicamentFormScreen}
                options={{ title: 'Édition Médicament' }}
            />
            <Stack.Screen
                name="ChatBot"
                component={ChatBotScreen}
                options={{ headerShown: false }}
            />
        </Stack.Navigator>
    );
};

export default PharmacienNavigator;
