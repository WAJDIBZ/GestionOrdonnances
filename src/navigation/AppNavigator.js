import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import AuthNavigator from './AuthNavigator';
import PatientNavigator from './PatientNavigator';
import PharmacienNavigator from './PharmacienNavigator';
import { ActivityIndicator, View, Text } from 'react-native';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const RoleTabsNavigator = () => {
    const { user } = useAuth();

    return (
        <Tab.Navigator screenOptions={{ headerShown: false }}>
            {user?.role === 'patient' && (
                <Tab.Screen
                    name="EspacePatient"
                    component={PatientNavigator}
                    options={{
                        tabBarLabel: 'Patient',
                        tabBarIcon: ({ color, size }) => (
                            <View style={{ transform: [{ scale: 1.2 }] }}><Text>👤</Text></View>
                        )
                    }}
                />
            )}
            {user?.role === 'pharmacien' && (
                <Tab.Screen
                    name="EspacePharmacien"
                    component={PharmacienNavigator}
                    options={{
                        tabBarLabel: 'Pharmacien',
                        tabBarIcon: ({ color, size }) => (
                            <View style={{ transform: [{ scale: 1.2 }] }}><Text>💊</Text></View>
                        )
                    }}
                />
            )}
        </Tab.Navigator>
    );
};

const AppNavigator = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {!user ? (
                    <Stack.Screen name="Auth" component={AuthNavigator} />
                ) : (
                    <Stack.Screen name="Main" component={RoleTabsNavigator} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
