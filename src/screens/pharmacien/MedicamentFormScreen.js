import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { MotiView } from '../../components/common/MotiWrapper';
import { useMedicament } from '../../context/MedicamentContext';
import { validateMedicamentForm } from '../../services/validation.service';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const MedicamentFormScreen = ({ route, navigation }) => {
    const { medicament } = route.params || {};
    const { addMedicament, updateMedicament, medicaments } = useMedicament();

    const [nom, setNom] = useState('');
    const [dosage, setDosage] = useState('');
    const [forme, setForme] = useState('');
    const [qteStock, setQteStock] = useState('');

    useEffect(() => {
        if (medicament) {
            setNom(medicament.nom);
            setDosage(medicament.dosage);
            setForme(medicament.forme);
            setQteStock(String(medicament.qteStock));
        }
    }, [medicament]);

    const handleSubmit = async () => {
        const validation = validateMedicamentForm({
            nom,
            dosage,
            forme,
            qteStock
        });

        if (!validation.valide) {
            Alert.alert('Erreur de validation', validation.errors.join('\n'));
            return;
        }

        const existingMed = medicaments.find(
            m => m.nom.toLowerCase() === nom.toLowerCase() && m.id !== medicament?.id
        );
        if (existingMed) {
            Alert.alert('Erreur', 'Un médicament avec ce nom existe déjà');
            return;
        }

        const data = {
            nom: nom.trim(),
            dosage: dosage.trim(),
            forme: forme.trim(),
            qteStock: parseInt(qteStock, 10)
        };

        try {
            if (medicament) {
                await updateMedicament(medicament.id, data);
            } else {
                await addMedicament(data);
            }
            navigation.goBack();
        } catch (e) {
            Alert.alert('Erreur', 'Impossible d\'enregistrer');
        }
    };

    return (
        <ScreenWrapper>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <MotiView
                    from={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring' }}
                >
                    <Card style={styles.card}>
                        <Text style={styles.title}>{medicament ? 'Modifier' : 'Ajouter'} un médicament</Text>

                        <Input
                            label="Nom"
                            value={nom}
                            onChangeText={setNom}
                            placeholder="Ex: Doliprane"
                            style={styles.inputContainer}
                            inputStyle={styles.input}
                            labelStyle={styles.label}
                            placeholderTextColor="rgba(255,255,255,0.5)"
                        />
                        <Input
                            label="Dosage"
                            value={dosage}
                            onChangeText={setDosage}
                            placeholder="Ex: 1000mg"
                            style={styles.inputContainer}
                            inputStyle={styles.input}
                            labelStyle={styles.label}
                            placeholderTextColor="rgba(255,255,255,0.5)"
                        />
                        <Input
                            label="Forme"
                            value={forme}
                            onChangeText={setForme}
                            placeholder="Ex: Comprimé"
                            style={styles.inputContainer}
                            inputStyle={styles.input}
                            labelStyle={styles.label}
                            placeholderTextColor="rgba(255,255,255,0.5)"
                        />
                        <Input
                            label="Quantité en stock"
                            value={qteStock}
                            onChangeText={setQteStock}
                            placeholder="Ex: 50"
                            keyboardType="numeric"
                            style={styles.inputContainer}
                            inputStyle={styles.input}
                            labelStyle={styles.label}
                            placeholderTextColor="rgba(255,255,255,0.5)"
                        />

                        <Button
                            title={medicament ? "Mettre à jour" : "Ajouter"}
                            onPress={handleSubmit}
                            style={styles.submitBtn}
                        />
                    </Card>
                </MotiView>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    scrollContent: {
        paddingVertical: 20,
    },
    card: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
        color: '#fff',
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
    submitBtn: {
        marginTop: 20,
        backgroundColor: '#4CAF50',
    },
});

export default MedicamentFormScreen;
