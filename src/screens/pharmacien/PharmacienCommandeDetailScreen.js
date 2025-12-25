import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from '../../components/common/MotiWrapper';
import { useCommande } from '../../context/CommandeContext';
import { validateMedicamentsDisponibilite } from '../../services/medicament.service';
import { getPatientName } from '../../services/auth.service';
import { COLORS, SHADOWS, BORDER_RADIUS, GRADIENTS } from '../../theme/colors';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const PharmacienCommandeDetailScreen = ({ route, navigation }) => {
    const { commande } = route.params;
    const { updateCommandeStatus } = useCommande();
    const [status, setStatus] = useState(commande.status);
    const [loading, setLoading] = useState(false);
    const patientName = getPatientName(commande.patientId);

    const handleStatusChange = async (newStatus) => {
        setLoading(true);
        
        if (newStatus === 'en_preparation') {
            const validation = await validateMedicamentsDisponibilite(commande.medicaments);
            if (!validation.valide) {
                let message = '';
                if (validation.stockEpuise && validation.stockEpuise.length > 0) {
                    message += `⛔ Stock épuisé (0 en stock):\n${validation.stockEpuise.join(', ')}\n\n`;
                }
                if (validation.indisponibles.length > 0) {
                    message += `❌ Médicaments non disponibles:\n${validation.indisponibles.join(', ')}\n\n`;
                }
                if (validation.stockInsuffisant.length > 0) {
                    message += '⚠️ Stock insuffisant:\n';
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
            await updateCommandeStatus(commande.id, newStatus, commande.medicaments);
            setStatus(newStatus);
            setLoading(false);
            Alert.alert('Succès', `Statut mis à jour : ${newStatus}`);
        } catch (e) {
            setLoading(false);
            Alert.alert('Erreur', 'Impossible de mettre à jour le statut');
        }
    };

    const getStatusStep = () => {
        switch (status) {
            case 'en_attente': return 1;
            case 'en_preparation': return 2;
            case 'prete': return 3;
            default: return 1;
        }
    };

    return (
        <ScreenWrapper>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <Text style={styles.backIcon}>←</Text>
                <Text style={styles.backText}>Retour</Text>
            </TouchableOpacity>

            <ScrollView 
                style={styles.scrollView} 
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <MotiView
                    from={{ opacity: 0, translateY: -20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'spring' }}
                >
                    <Card style={styles.headerCard} variant="gradient">
                        <View style={styles.headerTop}>
                            <View style={styles.headerIconWrapper}>
                                <Text style={styles.headerIcon}>📦</Text>
                            </View>
                            <Badge status={status} />
                        </View>
                        <Text style={styles.headerLabel}>COMMANDE</Text>
                        <Text style={styles.title}>#{commande.id.slice(-4)}</Text>
                        
                        <View style={styles.progressContainer}>
                            <View style={styles.progressTrack}>
                                <LinearGradient
                                    colors={GRADIENTS.success}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={[styles.progressFill, { width: `${(getStatusStep() / 3) * 100}%` }]}
                                />
                            </View>
                            <View style={styles.progressSteps}>
                                {['En attente', 'Préparation', 'Prête'].map((step, index) => (
                                    <View key={step} style={styles.progressStep}>
                                        <View style={[
                                            styles.progressDot,
                                            index < getStatusStep() && styles.progressDotActive
                                        ]}>
                                            {index < getStatusStep() && <Text style={styles.progressCheck}>✓</Text>}
                                        </View>
                                        <Text style={[
                                            styles.progressLabel,
                                            index < getStatusStep() && styles.progressLabelActive
                                        ]}>{step}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    </Card>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, translateX: -20 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ delay: 200, type: 'spring' }}
                >
                    <Card style={styles.infoCard} variant="elevated">
                        <View style={styles.infoGrid}>
                            <View style={styles.infoItem}>
                                <Text style={styles.infoIcon}>📅</Text>
                                <View>
                                    <Text style={styles.infoLabel}>Date</Text>
                                    <Text style={styles.infoValue}>
                                        {new Date(commande.dateCreation).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.infoItem}>
                                <Text style={styles.infoIcon}>👤</Text>
                                <View>
                                    <Text style={styles.infoLabel}>Patient</Text>
                                    <Text style={styles.infoValue}>{patientName}</Text>
                                </View>
                            </View>
                        </View>
                        <View style={styles.addressRow}>
                            <Text style={styles.addressIcon}>📍</Text>
                            <View style={styles.addressContent}>
                                <Text style={styles.addressLabel}>Livraison</Text>
                                <Text style={styles.addressValue}>{commande.adresseLivraison}</Text>
                            </View>
                        </View>
                        {commande.note ? (
                            <View style={styles.noteContainer}>
                                <Text style={styles.noteIcon}>📝</Text>
                                <View style={styles.noteContent}>
                                    <Text style={styles.noteLabel}>Note du patient</Text>
                                    <Text style={styles.noteText}>{commande.note}</Text>
                                </View>
                            </View>
                        ) : null}
                    </Card>
                </MotiView>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Médicaments à préparer</Text>
                    <View style={styles.countBadge}>
                        <Text style={styles.countText}>{commande.medicaments?.length || 0}</Text>
                    </View>
                </View>

                {(commande.medicaments || []).map((med, index) => (
                    <MotiView
                        key={index}
                        from={{ opacity: 0, translateX: -20 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        transition={{ delay: index * 100 + 300, type: 'spring' }}
                    >
                        <Card style={styles.medCard} variant="elevated">
                            <View style={styles.medHeader}>
                                <View style={styles.medIconWrapper}>
                                    <Text style={styles.medIcon}>💊</Text>
                                </View>
                                <View style={styles.medInfo}>
                                    <Text style={styles.medName}>{med.nom}</Text>
                                    <LinearGradient
                                        colors={GRADIENTS.primary}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.dosageBadge}
                                    >
                                        <Text style={styles.dosageText}>{med.dosage}</Text>
                                    </LinearGradient>
                                </View>
                            </View>
                            <View style={styles.cardDivider} />
                            <View style={styles.medDetailsContainer}>
                                <View style={styles.medDetailItem}>
                                    <Text style={styles.medDetailIcon}>🕒</Text>
                                    <View>
                                        <Text style={styles.medDetailLabel}>Posologie</Text>
                                        <Text style={styles.medDetailValue}>{med.quantiteParJour}x / jour</Text>
                                    </View>
                                </View>
                                <View style={styles.medDetailItem}>
                                    <Text style={styles.medDetailIcon}>📅</Text>
                                    <View>
                                        <Text style={styles.medDetailLabel}>Durée</Text>
                                        <Text style={styles.medDetailValue}>{med.duree} jours</Text>
                                    </View>
                                </View>
                            </View>
                        </Card>
                    </MotiView>
                ))}
            </ScrollView>

            <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ delay: 500, type: 'spring' }}
                style={styles.footer}
            >
                {status === 'en_attente' && (
                    <Button
                        title="Passer en Préparation"
                        onPress={() => handleStatusChange('en_preparation')}
                        variant="warning"
                        size="large"
                        icon="🔧"
                        loading={loading}
                        glow
                    />
                )}
                {status === 'en_preparation' && (
                    <Button
                        title="Marquer comme Prête"
                        onPress={() => handleStatusChange('prete')}
                        variant="success"
                        size="large"
                        icon="✓"
                        loading={loading}
                        glow
                    />
                )}
                {status === 'prete' && (
                    <View style={styles.completedBadge}>
                        <LinearGradient
                            colors={GRADIENTS.success}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.completedGradient}
                        >
                            <Text style={styles.completedIcon}>✓</Text>
                            <Text style={styles.completedText}>Commande Prête</Text>
                        </LinearGradient>
                    </View>
                )}
            </MotiView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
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
        marginBottom: 20,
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
        backgroundColor: COLORS.status.warning.bg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerIcon: {
        fontSize: 28,
    },
    headerLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.text.muted,
        letterSpacing: 1.5,
        marginBottom: 4,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: COLORS.text.primary,
        letterSpacing: -0.5,
        marginBottom: 20,
    },
    progressContainer: {
        marginTop: 8,
    },
    progressTrack: {
        height: 6,
        backgroundColor: COLORS.background.glassBorder,
        borderRadius: 3,
        overflow: 'hidden',
        marginBottom: 16,
    },
    progressFill: {
        height: '100%',
        borderRadius: 3,
    },
    progressSteps: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    progressStep: {
        alignItems: 'center',
    },
    progressDot: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: COLORS.background.glassBorder,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 6,
    },
    progressDotActive: {
        backgroundColor: COLORS.status.success.text,
    },
    progressCheck: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '700',
    },
    progressLabel: {
        fontSize: 11,
        color: COLORS.text.muted,
        fontWeight: '500',
    },
    progressLabelActive: {
        color: COLORS.status.success.text,
    },
    infoCard: {
        marginBottom: 20,
    },
    infoGrid: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    infoItem: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    infoIcon: {
        fontSize: 20,
        marginRight: 10,
    },
    infoLabel: {
        fontSize: 11,
        color: COLORS.text.muted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    infoValue: {
        fontSize: 15,
        color: COLORS.text.primary,
        fontWeight: '600',
    },
    addressRow: {
        flexDirection: 'row',
        backgroundColor: COLORS.background.glass,
        padding: 14,
        borderRadius: BORDER_RADIUS.lg,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
        marginBottom: 12,
    },
    addressIcon: {
        fontSize: 20,
        marginRight: 12,
    },
    addressContent: {
        flex: 1,
    },
    addressLabel: {
        fontSize: 11,
        color: COLORS.text.muted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    addressValue: {
        fontSize: 15,
        color: COLORS.text.primary,
        fontWeight: '500',
    },
    noteContainer: {
        flexDirection: 'row',
        backgroundColor: COLORS.status.warning.bg,
        padding: 14,
        borderRadius: BORDER_RADIUS.lg,
        borderWidth: 1,
        borderColor: COLORS.status.warning.border,
    },
    noteIcon: {
        fontSize: 20,
        marginRight: 12,
    },
    noteContent: {
        flex: 1,
    },
    noteLabel: {
        fontSize: 11,
        color: COLORS.status.warning.text,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 4,
        fontWeight: '600',
    },
    noteText: {
        fontStyle: 'italic',
        color: COLORS.text.primary,
        fontSize: 14,
        lineHeight: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.text.primary,
        letterSpacing: -0.3,
    },
    countBadge: {
        backgroundColor: COLORS.secondary.main,
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 10,
    },
    countText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '700',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 120,
    },
    medCard: {
        marginBottom: 14,
    },
    medHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 14,
    },
    medIconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: COLORS.status.success.bg,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    medIcon: {
        fontSize: 22,
    },
    medInfo: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    medName: {
        fontWeight: '700',
        fontSize: 17,
        color: COLORS.text.primary,
    },
    dosageBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: BORDER_RADIUS.md,
    },
    dosageText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '700',
    },
    cardDivider: {
        height: 1,
        backgroundColor: COLORS.background.glassBorder,
        marginBottom: 14,
    },
    medDetailsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    medDetailItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    medDetailIcon: {
        fontSize: 18,
        marginRight: 10,
    },
    medDetailLabel: {
        fontSize: 11,
        color: COLORS.text.muted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    medDetailValue: {
        fontSize: 15,
        color: COLORS.text.primary,
        fontWeight: '600',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        paddingBottom: 30,
        backgroundColor: COLORS.background.dark,
    },
    completedBadge: {
        borderRadius: BORDER_RADIUS.lg,
        overflow: 'hidden',
    },
    completedGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
    },
    completedIcon: {
        color: '#fff',
        fontSize: 20,
        marginRight: 10,
    },
    completedText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
});

export default PharmacienCommandeDetailScreen;
