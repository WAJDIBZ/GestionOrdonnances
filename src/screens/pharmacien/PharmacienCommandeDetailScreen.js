import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useCommande } from '../../context/CommandeContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const PharmacienCommandeDetailScreen = ({ route, navigation }) => {
    const { commande } = route.params;
    const { updateCommandeStatus } = useCommande();
    const [status, setStatus] = useState(commande.status);

    const handleStatusChange = async (newStatus) => {
        try {
            await updateCommandeStatus(commande.id, newStatus);
            setStatus(newStatus);
            Alert.alert('Succès', `Statut mis à jour : ${newStatus}`);
        } catch (e) {
            Alert.alert('Erreur', 'Impossible de mettre à jour le statut');
        }
    };

    return (
        <ScreenWrapper>
            <Card style={styles.headerCard}>
                <View style={styles.row}>
                    <Text style={styles.title}>Commande #{commande.id.slice(-4)}</Text>
                    <Badge status={status} />
                </View>
                <Text style={styles.date}>{new Date(commande.dateCreation).toLocaleString()}</Text>
                <Text style={styles.address}>Livraison : {commande.adresseLivraison}</Text>
                {commande.note ? <Text style={styles.note}>Note : {commande.note}</Text> : null}
            </Card>

            <Text style={styles.sectionTitle}>Médicaments à préparer</Text>
            <ScrollView style={styles.list}>
                {commande.medicaments.map((med, index) => (
                    <Card key={index} style={styles.medCard}>
                        <Text style={styles.medName}>{med.nom}</Text>
                        <Text>Dosage : {med.dosage}</Text>
                        <Text>Qté : {med.quantiteParJour} x {med.duree} jours</Text>
                    </Card>
                ))}
            </ScrollView>

            <View style={styles.actions}>
                {status === 'en_attente' && (
                    <Button
                        title="Passer en Préparation"
                        onPress={() => handleStatusChange('en_preparation')}
                    />
                )}
                {status === 'en_preparation' && (
                    <Button
                        title="Marquer comme Prête"
                        onPress={() => handleStatusChange('prete')}
                    />
                )}
                {status === 'prete' && (
                    <Button
                        title="Commande Terminée"
                        variant="secondary"
                        disabled={true}
                        onPress={() => { }}
                    />
                )}
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    headerCard: {
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#FF9800',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    date: {
        color: '#666',
        marginBottom: 4,
    },
    address: {
        fontWeight: '500',
        marginBottom: 4,
    },
    note: {
        fontStyle: 'italic',
        color: '#555',
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    list: {
        flex: 1,
    },
    medCard: {
        marginBottom: 8,
    },
    medName: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    actions: {
        marginTop: 20,
        marginBottom: 20,
    },
});

export default PharmacienCommandeDetailScreen;
