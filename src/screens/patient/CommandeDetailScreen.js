import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { MotiView } from '../../components/common/MotiWrapper';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const CommandeDetailScreen = ({ route }) => {
    const { commande } = route.params;

    return (
        <ScreenWrapper>
            <MotiView
                from={{ opacity: 0, translateY: -20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'spring' }}
            >
                <Card style={styles.headerCard}>
                    <View style={styles.row}>
                        <View>
                            <Text style={styles.label}>Commande</Text>
                            <Text style={styles.title}>#{commande.id.slice(-4)}</Text>
                        </View>
                        <Badge status={commande.status} />
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>📅 Date :</Text>
                        <Text style={styles.infoValue}>{new Date(commande.dateCreation).toLocaleString()}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>📍 Livraison :</Text>
                        <Text style={styles.infoValue}>{commande.adresseLivraison}</Text>
                    </View>
                </Card>
            </MotiView>

            <Text style={styles.sectionTitle}>Médicaments commandés</Text>
            <ScrollView style={styles.list} contentContainerStyle={{ paddingBottom: 20 }}>
                {commande.medicaments.map((med, index) => (
                    <MotiView
                        key={index}
                        from={{ opacity: 0, translateX: -20 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        transition={{ delay: index * 100 + 200, type: 'spring' }}
                    >
                        <Card style={styles.medCard}>
                            <Text style={styles.medName}>{med.nom}</Text>
                            <View style={styles.medDetailsContainer}>
                                <Text style={styles.medDetail}>
                                    <Text style={styles.medDetailLabel}>Posologie : </Text>
                                    {med.quantiteParJour}x / jour
                                </Text>
                                <Text style={styles.medDetail}>
                                    <Text style={styles.medDetailLabel}>Durée : </Text>
                                    {med.duree} jours
                                </Text>
                            </View>
                        </Card>
                    </MotiView>
                ))}
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    headerCard: {
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#4CAF50',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    label: {
        fontSize: 12,
        color: '#b8b8d1',
        marginBottom: 2,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        marginBottom: 15,
    },
    infoRow: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    infoLabel: {
        color: '#b8b8d1',
        width: 100,
        fontSize: 14,
    },
    infoValue: {
        color: '#fff',
        flex: 1,
        fontSize: 14,
        fontWeight: '500',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#fff',
        marginTop: 10,
    },
    list: {
        flex: 1,
    },
    medCard: {
        marginBottom: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    medName: {
        fontWeight: 'bold',
        fontSize: 18,
        color: '#fff',
        marginBottom: 8,
    },
    medDetailsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    medDetail: {
        color: '#e0e0e0',
        fontSize: 14,
    },
    medDetailLabel: {
        color: '#b8b8d1',
    },
});

export default CommandeDetailScreen;
