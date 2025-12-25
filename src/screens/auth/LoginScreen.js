import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions, Alert, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView, MotiText } from '../../components/common/MotiWrapper';
import { useAuth } from '../../context/AuthContext';
import { validateEmail, validatePassword } from '../../services/validation.service';
import { COLORS, SHADOWS, GRADIENTS, BORDER_RADIUS } from '../../theme/colors';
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
                        <View style={styles.logoContainer}>
                            <Text style={styles.logo}>⚕️</Text>
                        </View>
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
                        <Card style={styles.card} variant="gradient">
                            <Input
                                label="Email"
                                value={email}
                                onChangeText={setEmail}
                                placeholder="exemple@email.com"
                                icon="📧"
                                keyboardType="email-address"
                                style={styles.inputContainer}
                            />
                            <Input
                                label="Mot de passe"
                                value={password}
                                onChangeText={setPassword}
                                placeholder="Entrez votre mot de passe"
                                secureTextEntry
                                icon="🔒"
                                style={styles.inputContainer}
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
                                    icon="→"
                                    iconPosition="right"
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
        padding: 24,
        width: '100%',
        maxWidth: 420,
        alignSelf: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logoContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(102, 126, 234, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
        borderWidth: 2,
        borderColor: 'rgba(102, 126, 234, 0.4)',
        ...SHADOWS.glow(COLORS.primary.main),
    },
    logo: {
        fontSize: 50,
    },
    title: {
        fontSize: 36,
        fontWeight: '800',
        color: COLORS.text.primary,
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.text.secondary,
        letterSpacing: 0.3,
    },
    card: {
        padding: 28,
        backgroundColor: COLORS.background.glass,
        borderColor: COLORS.background.glassBorder,
        borderWidth: 1,
    },
    inputContainer: {
        marginBottom: 8,
    },
    button: {
        marginTop: 16,
    },
    hints: {
        marginTop: 32,
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.08)',
        paddingTop: 24,
    },
    hintTitle: {
        color: COLORS.text.muted,
        fontSize: 11,
        marginBottom: 16,
        textTransform: 'uppercase',
        letterSpacing: 2,
        fontWeight: '600',
    },
    hintRow: {
        width: '100%',
        gap: 10,
    },
    hintBadge: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 14,
        borderRadius: BORDER_RADIUS.md,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    hintLabel: {
        color: COLORS.primary.main,
        fontWeight: '700',
        fontSize: 12,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    hintText: {
        color: COLORS.text.primary,
        fontSize: 12,
        fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
        backgroundColor: 'rgba(0,0,0,0.2)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    footer: {
        marginTop: 28,
        alignItems: 'center',
    },
    backLink: {
        color: COLORS.text.secondary,
        fontSize: 14,
        fontWeight: '500',
    },
    backLinkText: {
        color: COLORS.primary.main,
        fontWeight: '600',
    }
});

export default LoginScreen;
