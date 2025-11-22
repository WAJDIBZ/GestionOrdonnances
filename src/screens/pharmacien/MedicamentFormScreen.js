import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useMedicament } from '../../context/MedicamentContext';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const MedicamentFormScreen = ({ route, navigation }) => {
    const { medicament } = route.params || {};
    const { addMedicament, updateMedicament } = useMedicament();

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
        if (!nom || !dosage || !forme || !qteStock) {
            Alert.alert('Erreur', 'Tous les champs sont obligatoires');
            return;
        }

        const data = {
            nom,
            dosage,
            forme,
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
            <ScrollView>
                <Card>
                    <Text style={styles.title}>{medicament ? 'Modifier' : 'Ajouter'} un médicament</Text>

                    <Input label="Nom" value={nom} onChangeText={setNom} placeholder="Ex: Doliprane" />
                    <Input label="Dosage" value={dosage} onChangeText={setDosage} placeholder="Ex: 1000mg" />
                    <Input label="Forme" value={forme} onChangeText={setForme} placeholder="Ex: Comprimé" />
                    <Input
                        label="Quantité en stock"
                        value={qteStock}
                        onChangeText={setQteStock}
                        placeholder="Ex: 50"
                        keyboardType="numeric"
                    />

                    <Button
                        title={medicament ? "Mettre à jour" : "Ajouter"}
                        onPress={handleSubmit}
                        style={styles.submitBtn}
                    />
                </Card>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#333',
    },
    submitBtn: {
        marginTop: 20,
    },
});

export default MedicamentFormScreen;
