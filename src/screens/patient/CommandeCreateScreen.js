import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, Platform, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from '../../components/common/MotiWrapper';
import { useCommande } from '../../context/CommandeContext';
import { useAuth } from '../../context/AuthContext';
import { validateMedicamentsDisponibilite } from '../../services/medicament.service';
import { validateOrdonnanceExpiration, validateRequired } from '../../services/validation.service';
import { COLORS, SHADOWS, BORDER_RADIUS, GRADIENTS } from '../../theme/colors';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const PHARMACIES = [
    { id: 'u_pharma_1', name: 'Pharmacie Centrale', adresse: '5 Avenue de la République', icon: '🏥' },
    { id: 'u_pharma_2', name: 'Pharmacie du Port', adresse: '12 Quai des Brumes', icon: '⚓' },
];

const CommandeCreateScreen = ({ route, navigation }) => {
    const { ordonnance } = route.params;
    const { addCommande } = useCommande();
    const { user } = useAuth();

    const [adresse, setAdresse] = useState(user?.adresse || '');
    const [selectedPharmacie, setSelectedPharmacie] = useState(PHARMACIES[0]);
    const [note, setNote] = useState('');

    const handleCreate = async () => {
        const adresseCheck = validateRequired(adresse, 'L\'adresse de livraison');
        if (!adresseCheck.valide) {
            Alert.alert('Erreur', adresseCheck.message);
            return;
        }

        const expirationCheck = validateOrdonnanceExpiration(ordonnance);
        if (!expirationCheck.valide) {
            Alert.alert('Ordonnance expirée', expirationCheck.message);
            return;
        }

        try {
            const validation = await validateMedicamentsDisponibilite(ordonnance.medicaments);
            
            if (!validation.valide) {
                let message = '';
                
                if (validation.indisponibles.length > 0) {
                    message += `Médicaments non disponibles:\n${validation.indisponibles.join(', ')}\n\n`;
                }
                
                if (validation.stockInsuffisant.length > 0) {
                    message += 'Stock insuffisant:\n';
                    validation.stockInsuffisant.forEach(med => {
                        message += `- ${med.nom}: ${med.stockActuel} en stock (demandé: ${med.demande})\n`;
                    });
                }
                
                message += '\nVeuillez contacter votre médecin ou choisir une autre pharmacie.';
                
                if (Platform.OS === 'web') {
                    window.alert('Commande impossible\n\n' + message);
                } else {
                    Alert.alert('Commande impossible', message);
                }
                return;
            }

            const newCommande = {
                ordonnanceId: ordonnance.id,
                patientId: user.id,
                pharmacienId: selectedPharmacie.id,
                adresseLivraison: adresse,
                note,
                medicaments: ordonnance.medicaments
            };

            await addCommande(newCommande);
            if (Platform.OS === 'web') {
                window.alert('Succès : Votre commande a été envoyée !');
            } else {
                Alert.alert('Succès', 'Votre commande a été envoyée !');
            }
            navigation.navigate('CommandeList');
        } catch (e) {
            Alert.alert('Erreur', 'Impossible de créer la commande');
        }
    };

    return (
        <ScreenWrapper>
            <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <MotiView
                    from={{ opacity: 0, translateY: -20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'spring' }}
                >
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Text style={styles.backIcon}>←</Text>
                        <Text style={styles.backText}>Retour</Text>
                    </TouchableOpacity>

                    <Card style={styles.headerCard} variant="gradient">
                        <View style={styles.headerTop}>
                            <View style={styles.headerIconWrapper}>
                                <Text style={styles.headerIcon}>🛒</Text>
                            </View>
                            <LinearGradient
                                colors={GRADIENTS.primary}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.newBadge}
                            >
                                <Text style={styles.newBadgeText}>NOUVEAU</Text>
                            </LinearGradient>
                        </View>
                        <Text style={styles.title}>Nouvelle Commande</Text>
                        <Text style={styles.subtitle}>Ordonnance du {new Date(ordonnance.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })}</Text>
                        <View style={styles.medCountBadge}>
                            <Text style={styles.medCountText}>💊 {ordonnance.medicaments.length} médicaments</Text>
                        </View>
                    </Card>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, translateX: -20 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ delay: 200, type: 'spring' }}
                >
                    <View style={styles.sectionHeader}>
                        <View style={styles.stepBadge}>
                            <Text style={styles.stepNumber}>1</Text>
                        </View>
                        <Text style={styles.sectionTitle}>Choisir une pharmacie</Text>
                    </View>
                    <View style={styles.pharmaciesGrid}>
                        {PHARMACIES.map((pharma) => (
                            <TouchableOpacity
                                key={pharma.id}
                                onPress={() => setSelectedPharmacie(pharma)}
                                activeOpacity={0.8}
                                style={styles.pharmacyCardWrapper}
                            >
                                <Card 
                                    style={[
                                        styles.pharmacyCard,
                                        selectedPharmacie.id === pharma.id && styles.selectedPharmacyCard
                                    ]}
                                    variant={selectedPharmacie.id === pharma.id ? 'elevated' : 'default'}
                                >
                                    <View style={styles.pharmacyContent}>
                                        <View style={[
                                            styles.pharmacyIconWrapper,
                                            selectedPharmacie.id === pharma.id && styles.selectedPharmacyIcon
                                        ]}>
                                            <Text style={styles.pharmacyIcon}>{pharma.icon}</Text>
                                        </View>
                                        <View style={styles.pharmacyInfo}>
                                            <Text style={[
                                                styles.pharmacyName,
                                                selectedPharmacie.id === pharma.id && styles.selectedPharmacyName
                                            ]}>{pharma.name}</Text>
                                            <Text style={styles.pharmacyAddress}>{pharma.adresse}</Text>
                                        </View>
                                        {selectedPharmacie.id === pharma.id && (
                                            <View style={styles.checkMark}>
                                                <Text style={styles.checkMarkText}>✓</Text>
                                            </View>
                                        )}
                                    </View>
                                </Card>
                            </TouchableOpacity>
                        ))}
                    </View>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, translateX: 20 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ delay: 400, type: 'spring' }}
                >
                    <View style={styles.sectionHeader}>
                        <View style={styles.stepBadge}>
                            <Text style={styles.stepNumber}>2</Text>
                        </View>
                        <Text style={styles.sectionTitle}>Livraison</Text>
                    </View>
                    <Card style={styles.inputCard} variant="elevated">
                        <Input
                            label="Adresse de livraison"
                            value={adresse}
                            onChangeText={setAdresse}
                            placeholder="Entrez votre adresse..."
                            multiline
                            icon="📍"
                        />
                        <Input
                            label="Note pour le pharmacien (optionnel)"
                            value={note}
                            onChangeText={setNote}
                            placeholder="Code porte, instructions..."
                            multiline
                            icon="📝"
                        />
                    </Card>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 600, type: 'spring' }}
                    style={styles.footer}
                >
                    <Button
                        title="Valider la commande"
                        onPress={handleCreate}
                        variant="success"
                        size="large"
                        icon="✓"
                        glow
                    />
                </MotiView>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    scroll: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    backIcon: {
        fontSize: 24,
        color: COLORS.primary.main,
        marginRight: 8,
    },
    backText: {
        fontSize: 16,
        color: COLORS.primary.main,
        fontWeight: '600',
    },
    headerCard: {
        marginBottom: 28,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    headerIconWrapper: {
        width: 56,
        height: 56,
        borderRadius: 16,
        backgroundColor: COLORS.status.success.bg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerIcon: {
        fontSize: 28,
    },
    newBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: BORDER_RADIUS.full,
    },
    newBadgeText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: COLORS.text.primary,
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    subtitle: {
        color: COLORS.text.secondary,
        fontSize: 15,
        marginBottom: 16,
    },
    medCountBadge: {
        backgroundColor: COLORS.background.glass,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: BORDER_RADIUS.md,
        alignSelf: 'flex-start',
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
    },
    medCountText: {
        color: COLORS.text.primary,
        fontSize: 14,
        fontWeight: '600',
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    stepBadge: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.primary.main,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    stepNumber: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.text.primary,
        letterSpacing: -0.3,
    },
    pharmaciesGrid: {
        marginBottom: 28,
    },
    pharmacyCardWrapper: {
        marginBottom: 12,
    },
    pharmacyCard: {
        borderWidth: 2,
        borderColor: 'transparent',
    },
    selectedPharmacyCard: {
        borderColor: COLORS.status.success.text,
    },
    pharmacyContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    pharmacyIconWrapper: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: COLORS.background.glass,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
    },
    selectedPharmacyIcon: {
        backgroundColor: COLORS.status.success.bg,
        borderColor: COLORS.status.success.border,
    },
    pharmacyIcon: {
        fontSize: 22,
    },
    pharmacyInfo: {
        flex: 1,
    },
    pharmacyName: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text.primary,
        marginBottom: 2,
    },
    selectedPharmacyName: {
        color: COLORS.status.success.text,
    },
    pharmacyAddress: {
        fontSize: 13,
        color: COLORS.text.secondary,
    },
    checkMark: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: COLORS.status.success.text,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkMarkText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    inputCard: {
        marginBottom: 28,
    },
    footer: {
        marginTop: 10,
    },
});

export default CommandeCreateScreen;
