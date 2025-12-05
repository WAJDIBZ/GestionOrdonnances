import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions, Alert, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView, MotiText } from '../../components/common/MotiWrapper';
import { useAuth } from '../../context/AuthContext';
import { validateEmail, validatePassword } from '../../services/validation.service';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const { height, width } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, loading } = useAuth();

    const handleLogin = async () => {
        const emailCheck = validateEmail(email);
        if (!emailCheck.valide) {
            Alert.alert('Erreur', emailCheck.message);
            return;
        }

        const passwordCheck = validatePassword(password);
        if (!passwordCheck.valide) {
            Alert.alert('Erreur', passwordCheck.message);
            return;
        }

        try {
            await login(email.trim().toLowerCase(), password);
        } catch (e) {
            Alert.alert('Erreur', e.message);
        }
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#0f0c29', '#302b63', '#24243e']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.background}
            />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <View style={styles.content}>
                    <MotiView
                        from={{ opacity: 0, translateY: -50 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'spring', damping: 15 }}
                        style={styles.header}
                    >
                        <Text style={styles.logo}>⚕️</Text>
                        <MotiText
                            from={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: 'spring', delay: 200 }}
                            style={styles.title}
                        >
                            Connexion
                        </MotiText>
                        <Text style={styles.subtitle}>Accédez à votre espace santé</Text>
                    </MotiView>

                    <MotiView
                        from={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'timing', delay: 300, duration: 500 }}
                    >
                        <Card style={styles.card}>
                            <Input
                                label="Email"
                                value={email}
                                onChangeText={setEmail}
                                placeholder="exemple@email.com"
                                keyboardType="email-address"
                                style={styles.inputContainer}
                                inputStyle={styles.input}
                                labelStyle={styles.label}
                                placeholderTextColor="rgba(255,255,255,0.5)"
                            />
                            <Input
                                label="Mot de passe"
                                value={password}
                                onChangeText={setPassword}
                                placeholder="••••••"
                                secureTextEntry
                                style={styles.inputContainer}
                                inputStyle={styles.input}
                                labelStyle={styles.label}
                                placeholderTextColor="rgba(255,255,255,0.5)"
                            />

                            <MotiView
                                from={{ opacity: 0, translateY: 20 }}
                                animate={{ opacity: 1, translateY: 0 }}
                                transition={{ type: 'spring', delay: 500 }}
                            >
                                <Button
                                    title="Se connecter"
                                    onPress={handleLogin}
                                    loading={loading}
                                    style={styles.button}
                                />
                            </MotiView>

                            <View style={styles.hints}>
                                <Text style={styles.hintTitle}>Comptes de test :</Text>
                                <View style={styles.hintRow}>
                                    <View style={styles.hintBadge}>
                                        <Text style={styles.hintLabel}>Patient</Text>
                                        <Text style={styles.hintText}>wajdi@gmail.com / 123</Text>
                                    </View>
                                    <View style={styles.hintBadge}>
                                        <Text style={styles.hintLabel}>Pharmacien</Text>
                                        <Text style={styles.hintText}>nourchene@gmail.com / 123</Text>
                                    </View>
                                </View>
                            </View>
                        </Card>
                    </MotiView>

                    <MotiView
                        from={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 800 }}
                        style={styles.footer}
                    >
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Text style={styles.backLink}>Retour à l'accueil</Text>
                        </TouchableOpacity>
                    </MotiView>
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
        color: '#b8b8d1',
    },
    card: {
        padding: 25,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
    },
    inputContainer: {
        marginBottom: 20,
    },
    input: {
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        borderColor: 'rgba(255, 255, 255, 0.3)',
        color: '#fff',
        borderWidth: 1,
    },
    label: {
        color: '#e0e0e0',
    },
    button: {
        marginTop: 10,
        backgroundColor: '#4CAF50',
    },
    hints: {
        marginTop: 30,
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.1)',
        paddingTop: 20,
    },
    hintTitle: {
        color: '#b8b8d1',
        fontSize: 12,
        marginBottom: 10,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    hintRow: {
        width: '100%',
    },
    hintBadge: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 10,
        borderRadius: 8,
        marginBottom: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    hintLabel: {
        color: '#4CAF50',
        fontWeight: 'bold',
        fontSize: 12,
    },
    hintText: {
        color: '#fff',
        fontSize: 12,
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    },
    footer: {
        marginTop: 20,
        alignItems: 'center',
    },
    backLink: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 14,
        textDecorationLine: 'underline',
    }
});

export default LoginScreen;
