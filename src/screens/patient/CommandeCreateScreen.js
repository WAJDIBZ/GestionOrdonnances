import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, Platform } from 'react-native';
import { useCommande } from '../../context/CommandeContext';
import { useAuth } from '../../context/AuthContext';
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
        if (!adresse) {
            Alert.alert('Erreur', 'L\'adresse de livraison est obligatoire');
            return;
        }

        try {
            const newCommande = {
                ordonnanceId: ordonnance.id,
                patientId: user.id,
                pharmacienId: selectedPharmacie.id,
                adresseLivraison: adresse,
                note,
                medicaments: ordonnance.medicaments // Copy meds snapshot
            };

            await addCommande(newCommande);
            // On web, Alert might behave differently, so we navigate immediately after alert or just navigate.
            // Using a simple pattern that works on both:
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
            <ScrollView style={styles.scroll}>
                <Card>
                    <Text style={styles.title}>Nouvelle Commande</Text>
                    <Text style={styles.subtitle}>Ordonnance du {new Date(ordonnance.date).toLocaleDateString()}</Text>
                </Card>

                <Card>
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
                    <Text style={styles.selectedPharma}>Sélectionné : {selectedPharmacie.name}</Text>
                </Card>

                <Card>
                    <Text style={styles.sectionTitle}>2. Livraison</Text>
                    <Input
                        label="Adresse de livraison"
                        value={adresse}
                        onChangeText={setAdresse}
                        placeholder="Votre adresse..."
                        multiline
                    />
                    <Input
                        label="Note pour le pharmacien (optionnel)"
                        value={note}
                        onChangeText={setNote}
                        placeholder="Code porte, instructions..."
                        multiline
                    />
                </Card>

                <View style={styles.footer}>
                    <Button title="Valider la commande" onPress={handleCreate} />
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    scroll: {
        flex: 1,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
    },
    subtitle: {
        color: '#666',
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
        color: '#4A90E2',
    },
    pharmaBtn: {
        marginVertical: 4,
    },
    selectedPharma: {
        marginTop: 8,
        fontStyle: 'italic',
        color: '#2E7D32',
        fontWeight: 'bold',
    },
    footer: {
        marginTop: 20,
        marginBottom: 40,
    },
});

export default CommandeCreateScreen;
