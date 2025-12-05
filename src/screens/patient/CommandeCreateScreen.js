import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, Platform } from 'react-native';
import { MotiView } from '../../components/common/MotiWrapper';
import { useCommande } from '../../context/CommandeContext';
import { useAuth } from '../../context/AuthContext';
import { validateMedicamentsDisponibilite } from '../../services/medicament.service';
import { validateOrdonnanceExpiration, validateRequired } from '../../services/validation.service';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const PHARMACIES = [
    { id: 'u_pharma_1', name: 'Pharmacie Centrale', adresse: '5 Avenue de la République' },
    { id: 'u_pharma_2', name: 'Pharmacie du Port', adresse: '12 Quai des Brumes' },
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
            <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
                <MotiView
                    from={{ opacity: 0, translateY: -20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'spring' }}
                >
                    <Card style={styles.headerCard}>
                        <Text style={styles.title}>Nouvelle Commande</Text>
                        <Text style={styles.subtitle}>Ordonnance du {new Date(ordonnance.date).toLocaleDateString()}</Text>
                    </Card>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, translateX: -20 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ delay: 200, type: 'spring' }}
                >
                    <Card style={styles.sectionCard}>
                        <Text style={styles.sectionTitle}>1. Choisir une pharmacie</Text>
                        {PHARMACIES.map((pharma) => (
                            <Button
                                key={pharma.id}
                                title={pharma.name}
                                variant={selectedPharmacie.id === pharma.id ? 'primary' : 'secondary'}
                                onPress={() => setSelectedPharmacie(pharma)}
                                style={styles.pharmaBtn}
                            />
                        ))}
                        <View style={styles.selectedContainer}>
                            <Text style={styles.selectedLabel}>Sélectionné : </Text>
                            <Text style={styles.selectedPharma}>{selectedPharmacie.name}</Text>
                        </View>
                    </Card>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, translateX: 20 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ delay: 400, type: 'spring' }}
                >
                    <Card style={styles.sectionCard}>
                        <Text style={styles.sectionTitle}>2. Livraison</Text>
                        <Input
                            label="Adresse de livraison"
                            value={adresse}
                            onChangeText={setAdresse}
                            placeholder="Votre adresse..."
                            multiline
                            style={styles.inputContainer}
                            inputStyle={styles.input}
                            labelStyle={styles.label}
                            placeholderTextColor="rgba(255,255,255,0.5)"
                        />
                        <Input
                            label="Note pour le pharmacien (optionnel)"
                            value={note}
                            onChangeText={setNote}
                            placeholder="Code porte, instructions..."
                            multiline
                            style={styles.inputContainer}
                            inputStyle={styles.input}
                            labelStyle={styles.label}
                            placeholderTextColor="rgba(255,255,255,0.5)"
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
                        style={styles.submitBtn}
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
    headerCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        marginBottom: 20,
    },
    sectionCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    subtitle: {
        color: '#b8b8d1',
        marginTop: 4,
        fontSize: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#4CAF50',
    },
    pharmaBtn: {
        marginVertical: 6,
    },
    selectedContainer: {
        flexDirection: 'row',
        marginTop: 15,
        padding: 10,
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        borderRadius: 8,
        alignItems: 'center',
    },
    selectedLabel: {
        color: '#b8b8d1',
        fontSize: 14,
    },
    selectedPharma: {
        color: '#4CAF50',
        fontWeight: 'bold',
        fontSize: 14,
    },
    inputContainer: {
        marginBottom: 15,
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
    footer: {
        marginTop: 10,
    },
    submitBtn: {
        shadowColor: '#4CAF50',
        shadowOpacity: 0.4,
        shadowRadius: 10,
    },
});

export default CommandeCreateScreen;
