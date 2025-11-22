import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const CommandeDetailScreen = ({ route }) => {
    const { commande } = route.params;

    return (
        <ScreenWrapper>
            <Card style={styles.headerCard}>
                <View style={styles.row}>
                    <Text style={styles.title}>Commande #{commande.id.slice(-4)}</Text>
                    <Badge status={commande.status} />
                </View>
                <Text style={styles.date}>{new Date(commande.dateCreation).toLocaleString()}</Text>
                <Text style={styles.address}>Livraison à : {commande.adresseLivraison}</Text>
            </Card>

            <Text style={styles.sectionTitle}>Médicaments</Text>
            <ScrollView style={styles.list}>
                {commande.medicaments.map((med, index) => (
                    <Card key={index} style={styles.medCard}>
                        <Text style={styles.medName}>{med.nom}</Text>
                        <Text>Qté/j: {med.quantiteParJour} | Durée: {med.duree}j</Text>
                    </Card>
                ))}
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    headerCard: {
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#2E7D32',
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
        marginBottom: 8,
    },
    address: {
        fontWeight: '500',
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
});

export default CommandeDetailScreen;
