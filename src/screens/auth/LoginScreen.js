import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Dimensions, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const { height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, loading } = useAuth();

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Erreur', 'Veuillez remplir tous les champs');
            return;
        }
        try {
            await login(email, password);
        } catch (e) {
            Alert.alert('Erreur', e.message);
        }
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#4c669f', '#3b5998', '#192f6a']}
                style={styles.background}
            />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <View style={styles.content}>
                    <View style={styles.header}>
                        <Text style={styles.logo}>⚕️</Text>
                        <Text style={styles.title}>Connexion</Text>
                        <Text style={styles.subtitle}>Accédez à votre espace santé</Text>
                    </View>

                    <Card style={styles.card}>
                        <Input
                            label="Email"
                            value={email}
                            onChangeText={setEmail}
                            placeholder="exemple@email.com"
                            keyboardType="email-address"
                        />
                        <Input
                            label="Mot de passe"
                            value={password}
                            onChangeText={setPassword}
                            placeholder="••••••"
                            secureTextEntry
                        />
                        <Button
                            title="Se connecter"
                            onPress={handleLogin}
                            loading={loading}
                            style={styles.button}
                        />

                        <View style={styles.hints}>
                            <Text style={styles.hintText}>Patient: patient@test.com / 123</Text>
                            <Text style={styles.hintText}>Pharma: pharma@test.com / 123</Text>
                        </View>
                    </Card>
                </View>
            </KeyboardAvoidingView>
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
    keyboardView: {
        flex: 1,
        justifyContent: 'center',
    },
    content: {
        padding: 20,
        width: '100%',
        maxWidth: 400,
        alignSelf: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    logo: {
        fontSize: 60,
        marginBottom: 10,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 5,
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#e0e0e0',
    },
    card: {
        padding: 25,
    },
    button: {
        marginTop: 10,
    },
    hints: {
        marginTop: 20,
        alignItems: 'center',
    },
    hintText: {
        color: '#666',
        fontSize: 12,
        marginBottom: 4,
    }
});

export default LoginScreen;
