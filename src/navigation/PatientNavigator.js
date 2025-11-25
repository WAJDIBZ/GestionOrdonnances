import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PatientHomeScreen from '../screens/patient/PatientHomeScreen';
import OrdonnanceDetailScreen from '../screens/patient/OrdonnanceDetailScreen';
import CommandeCreateScreen from '../screens/patient/CommandeCreateScreen';
import CommandeListScreen from '../screens/patient/CommandeListScreen';
import CommandeDetailScreen from '../screens/patient/CommandeDetailScreen';
import ChatBotScreen from '../screens/ChatBotScreen';

const Stack = createNativeStackNavigator();

const PatientNavigator = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: '#4A90E2' },
                headerTintColor: '#fff',
                headerTitleStyle: { fontWeight: 'bold' },
            }}
        >
            <Stack.Screen
                name="PatientHome"
                component={PatientHomeScreen}
                options={{ title: 'Mes Ordonnances' }}
            />
            <Stack.Screen
                name="OrdonnanceDetail"
                component={OrdonnanceDetailScreen}
                options={{ title: 'Détail Ordonnance' }}
            />
            <Stack.Screen
                name="CommandeCreate"
                component={CommandeCreateScreen}
                options={{ title: 'Commander' }}
            />
            <Stack.Screen
                name="CommandeList"
                component={CommandeListScreen}
                options={{ title: 'Mes Commandes' }}
            />
            <Stack.Screen
                name="CommandeDetail"
                component={CommandeDetailScreen}
                options={{ title: 'Suivi Commande' }}
            />
            <Stack.Screen
                name="ChatBot"
                component={ChatBotScreen}
                options={{ headerShown: false }}
            />
        </Stack.Navigator>
    );
};

export default PatientNavigator;
