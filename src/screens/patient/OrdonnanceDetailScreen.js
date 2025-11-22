import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const OrdonnanceDetailScreen = ({ route, navigation }) => {
    const { ordonnance } = route.params;

    return (
        <ScreenWrapper>
            <Card style={styles.headerCard}>
                <Text style={styles.title}>Ordonnance du {new Date(ordonnance.date).toLocaleDateString()}</Text>
                <Text style={styles.doctor}>Dr. {ordonnance.medecin}</Text>
            </Card>

            <Text style={styles.sectionTitle}>Médicaments prescrits</Text>
            <ScrollView style={styles.list}>
                {ordonnance.medicaments.map((med, index) => (
                    <Card key={index} style={styles.medCard}>
                        <Text style={styles.medName}>{med.nom}</Text>
                        <Text style={styles.medDetails}>
                            {med.dosage} - {med.forme}
                        </Text>
                        <Text style={styles.medInstruction}>
                            {med.quantiteParJour} fois/jour pendant {med.duree} jours
                        </Text>
                    </Card>
                ))}
            </ScrollView>

            <View style={styles.footer}>
                <Button
                    title="Commander cette ordonnance"
                    onPress={() => navigation.navigate('CommandeCreate', { ordonnance })}
                />
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    headerCard: {
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#4A90E2',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    doctor: {
        fontSize: 16,
        color: '#666',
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
        marginBottom: 10,
    },
    medName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2E7D32',
    },
    medDetails: {
        color: '#555',
        marginTop: 2,
    },
    medInstruction: {
        marginTop: 4,
        fontStyle: 'italic',
        color: '#777',
    },
    footer: {
        marginTop: 20,
        marginBottom: 20,
    },
});

export default OrdonnanceDetailScreen;
