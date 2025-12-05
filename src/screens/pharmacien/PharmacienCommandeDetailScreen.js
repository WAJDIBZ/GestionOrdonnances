import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { MotiView } from '../../components/common/MotiWrapper';
import { useCommande } from '../../context/CommandeContext';
import { validateMedicamentsDisponibilite } from '../../services/medicament.service';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const PharmacienCommandeDetailScreen = ({ route, navigation }) => {
    const { commande } = route.params;
    const { updateCommandeStatus } = useCommande();
    const [status, setStatus] = useState(commande.status);
    const [loading, setLoading] = useState(false);

    const handleStatusChange = async (newStatus) => {
        setLoading(true);
        
        if (newStatus === 'en_preparation') {
            const validation = await validateMedicamentsDisponibilite(commande.medicaments);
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
                Alert.alert('Impossible de préparer', message);
                setLoading(false);
                return;
            }
        }
        try {
            await updateCommandeStatus(commande.id, newStatus);
            setStatus(newStatus);
            setLoading(false);
            Alert.alert('Succès', `Statut mis à jour : ${newStatus}`);
        } catch (e) {
            setLoading(false);
            Alert.alert('Erreur', 'Impossible de mettre à jour le statut');
        }
    };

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
                        <Badge status={status} />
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
                    {commande.note ? (
                        <View style={styles.noteContainer}>
                            <Text style={styles.noteLabel}>Note du patient :</Text>
                            <Text style={styles.note}>{commande.note}</Text>
                        </View>
                    ) : null}
                </Card>
            </MotiView>

            <Text style={styles.sectionTitle}>Médicaments à préparer</Text>
            <ScrollView style={styles.list} contentContainerStyle={{ paddingBottom: 20 }}>
                {commande.medicaments.map((med, index) => (
                    <MotiView
                        key={index}
                        from={{ opacity: 0, translateX: -20 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        transition={{ delay: index * 100 + 300, type: 'spring' }}
                    >
                        <Card style={styles.medCard}>
                            <View style={styles.medHeader}>
                                <Text style={styles.medName}>{med.nom}</Text>
                                <View style={styles.dosageBadge}>
                                    <Text style={styles.dosageText}>{med.dosage}</Text>
                                </View>
                            </View>
                            <View style={styles.medDetailsContainer}>
                                <Text style={styles.medDetail}>
                                    <Text style={styles.medDetailLabel}>Durée : </Text>
                                    {med.duree} jours
                                </Text>
                                <Text style={styles.medDetail}>
                                    <Text style={styles.medDetailLabel}>Posologie : </Text>
                                    {med.quantiteParJour}x / jour
                                </Text>
                            </View>
                        </Card>
                    </MotiView>
                ))}
            </ScrollView>

            <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ delay: 500, type: 'spring' }}
                style={styles.actions}
            >
                {status === 'en_attente' && (
                    <Button
                        title="Passer en Préparation"
                        onPress={() => handleStatusChange('en_preparation')}
                        style={styles.actionButton}
                        loading={loading}
                    />
                )}
                {status === 'en_preparation' && (
                    <Button
                        title="Marquer comme Prête"
                        onPress={() => handleStatusChange('prete')}
                        style={styles.actionButton}
                        loading={loading}
                    />
                )}
                {status === 'prete' && (
                    <Button
                        title="Commande Terminée"
                        variant="secondary"
                        disabled={true}
                        onPress={() => { }}
                        style={styles.disabledButton}
                    />
                )}
            </MotiView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    headerCard: {
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#FF9800',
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
    noteContainer: {
        marginTop: 10,
        padding: 10,
        backgroundColor: 'rgba(255, 152, 0, 0.1)',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'rgba(255, 152, 0, 0.3)',
    },
    noteLabel: {
        color: '#FF9800',
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    note: {
        fontStyle: 'italic',
        color: '#e0e0e0',
        fontSize: 14,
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
    medHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    medName: {
        fontWeight: 'bold',
        fontSize: 18,
        color: '#fff',
    },
    dosageBadge: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },
    dosageText: {
        color: '#b8b8d1',
        fontSize: 12,
        fontWeight: 'bold',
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
    actions: {
        marginTop: 10,
        marginBottom: 10,
    },
    actionButton: {
        shadowColor: '#FF9800',
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    disabledButton: {
        opacity: 0.7,
    }
});

export default PharmacienCommandeDetailScreen;
