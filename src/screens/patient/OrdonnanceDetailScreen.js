import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from '../../components/common/MotiWrapper';
import { COLORS, SHADOWS, BORDER_RADIUS, GRADIENTS } from '../../theme/colors';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import ScreenWrapper from '../../components/common/ScreenWrapper';
import { useCommande } from '../../context/CommandeContext';

const { width } = Dimensions.get('window');

const OrdonnanceDetailScreen = ({ route, navigation }) => {
    const { ordonnance } = route.params;
    const { isOrdonnanceOrdered } = useCommande();
    const [selectedMed, setSelectedMed] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [alreadyOrdered, setAlreadyOrdered] = useState(false);
    const [checkingOrder, setCheckingOrder] = useState(true);

    useEffect(() => {
        checkIfOrdered();
    }, []);

    const checkIfOrdered = async () => {
        try {
            const ordered = await isOrdonnanceOrdered(ordonnance.id);
            setAlreadyOrdered(ordered);
        } catch (error) {
            console.error('Error checking order status:', error);
        } finally {
            setCheckingOrder(false);
        }
    };

    const openMedDetail = (med) => {
        setSelectedMed(med);
        setModalVisible(true);
    };

    const closeMedDetail = () => {
        setModalVisible(false);
        setSelectedMed(null);
    };

    const calculateTotalQuantity = (med) => {
        return med.quantite || (med.quantiteParJour * med.duree) || 1;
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
                                <Text style={styles.headerIcon}>📋</Text>
                            </View>
                            {alreadyOrdered ? (
                                <LinearGradient
                                    colors={GRADIENTS.warning}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.activeBadge}
                                >
                                    <Text style={styles.activeBadgeText}>COMMANDÉE</Text>
                                </LinearGradient>
                            ) : (
                                <LinearGradient
                                    colors={GRADIENTS.success}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.activeBadge}
                                >
                                    <Text style={styles.activeBadgeText}>ACTIVE</Text>
                                </LinearGradient>
                            )}
                        </View>
                        <Text style={styles.title}>Ordonnance</Text>
                        <Text style={styles.date}>{new Date(ordonnance.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</Text>
                        <View style={styles.doctorRow}>
                            <Text style={styles.doctorIcon}>👨‍⚕️</Text>
                            <View style={styles.doctorInfo}>
                                <Text style={styles.doctor}>Dr. {ordonnance.medecin}</Text>
                                {ordonnance.medecinSpecialite && (
                                    <Text style={styles.doctorSpecialite}>{ordonnance.medecinSpecialite}</Text>
                                )}
                            </View>
                        </View>
                    </Card>
                </MotiView>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Médicaments prescrits</Text>
                    <View style={styles.countBadge}>
                        <Text style={styles.countText}>{ordonnance.medicaments?.length || 0}</Text>
                    </View>
                </View>

                <Text style={styles.tapHint}>Appuyez sur un médicament pour voir les détails</Text>

                {(ordonnance.medicaments || []).map((med, index) => (
                    <MotiView
                        key={index}
                        from={{ opacity: 0, translateX: -20 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        transition={{ delay: index * 100 + 200, type: 'spring' }}
                    >
                        <TouchableOpacity onPress={() => openMedDetail(med)} activeOpacity={0.7}>
                            <Card style={styles.medCard} variant="elevated">
                                <View style={styles.medHeader}>
                                    <View style={styles.medIconWrapper}>
                                        <Text style={styles.medIcon}>💊</Text>
                                    </View>
                                    <View style={styles.medInfo}>
                                        <Text style={styles.medName}>{med.nom}</Text>
                                        <Text style={styles.medForme}>{med.forme}</Text>
                                    </View>
                                    <LinearGradient
                                        colors={GRADIENTS.primary}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.dosageBadge}
                                    >
                                        <Text style={styles.dosageText}>{med.dosage}</Text>
                                    </LinearGradient>
                                </View>
                                <View style={styles.cardDivider} />
                                <View style={styles.instructionContainer}>
                                    <View style={styles.instructionItem}>
                                        <Text style={styles.instructionIcon}>🕒</Text>
                                        <View>
                                            <Text style={styles.instructionLabel}>Fréquence</Text>
                                            <Text style={styles.instructionValue}>{med.quantiteParJour}x / jour</Text>
                                        </View>
                                    </View>
                                    <View style={styles.instructionItem}>
                                        <Text style={styles.instructionIcon}>📅</Text>
                                        <View>
                                            <Text style={styles.instructionLabel}>Durée</Text>
                                            <Text style={styles.instructionValue}>{med.duree} jours</Text>
                                        </View>
                                    </View>
                                </View>
                                <View style={styles.viewMoreRow}>
                                    <Text style={styles.viewMoreText}>Voir les détails</Text>
                                    <Text style={styles.viewMoreIcon}>→</Text>
                                </View>
                            </Card>
                        </TouchableOpacity>
                    </MotiView>
                ))}
            </ScrollView>

            <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ delay: 400, type: 'spring' }}
                style={styles.footer}
            >
                {alreadyOrdered ? (
                    <View style={styles.disabledButtonContainer}>
                        <View style={styles.disabledButton}>
                            <Text style={styles.disabledIcon}>✓</Text>
                            <Text style={styles.disabledText}>Ordonnance déjà commandée</Text>
                        </View>
                        <Text style={styles.disabledHint}>Consultez vos commandes pour suivre l'état</Text>
                    </View>
                ) : (
                    <Button
                        title="Commander cette ordonnance"
                        onPress={() => navigation.navigate('CommandeCreate', { ordonnance })}
                        variant="success"
                        size="large"
                        icon="🛒"
                        glow
                        disabled={checkingOrder}
                    />
                )}
            </MotiView>

            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={closeMedDetail}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        {selectedMed && (
                            <>
                                <LinearGradient
                                    colors={GRADIENTS.primary}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={styles.modalHeader}
                                >
                                    <View style={styles.modalIconWrapper}>
                                        <Text style={styles.modalIcon}>💊</Text>
                                    </View>
                                    <Text style={styles.modalTitle}>{selectedMed.nom}</Text>
                                    <Text style={styles.modalSubtitle}>{selectedMed.forme}</Text>
                                </LinearGradient>

                                <View style={styles.modalBody}>
                                    <View style={styles.detailRow}>
                                        <View style={styles.detailItem}>
                                            <Text style={styles.detailIcon}>💉</Text>
                                            <Text style={styles.detailLabel}>Dosage</Text>
                                            <Text style={styles.detailValue}>{selectedMed.dosage}</Text>
                                        </View>
                                        <View style={styles.detailItem}>
                                            <Text style={styles.detailIcon}>🕒</Text>
                                            <Text style={styles.detailLabel}>Fréquence</Text>
                                            <Text style={styles.detailValue}>{selectedMed.quantiteParJour}x/jour</Text>
                                        </View>
                                    </View>

                                    <View style={styles.detailRow}>
                                        <View style={styles.detailItem}>
                                            <Text style={styles.detailIcon}>📅</Text>
                                            <Text style={styles.detailLabel}>Durée</Text>
                                            <Text style={styles.detailValue}>{selectedMed.duree} jours</Text>
                                        </View>
                                        <View style={styles.detailItem}>
                                            <Text style={styles.detailIcon}>📦</Text>
                                            <Text style={styles.detailLabel}>Total nécessaire</Text>
                                            <Text style={styles.detailValue}>{calculateTotalQuantity(selectedMed)} unités</Text>
                                        </View>
                                    </View>

                                    {selectedMed.instructions && (
                                        <View style={styles.instructionsBox}>
                                            <Text style={styles.instructionsTitle}>📝 Instructions</Text>
                                            <Text style={styles.instructionsText}>{selectedMed.instructions}</Text>
                                        </View>
                                    )}

                                    {selectedMed.effetsSecondaires && (
                                        <View style={styles.warningBox}>
                                            <Text style={styles.warningTitle}>⚠️ Effets secondaires possibles</Text>
                                            <Text style={styles.warningText}>{selectedMed.effetsSecondaires}</Text>
                                        </View>
                                    )}
                                </View>

                                <TouchableOpacity style={styles.closeButton} onPress={closeMedDetail}>
                                    <LinearGradient
                                        colors={GRADIENTS.primary}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.closeButtonGradient}
                                    >
                                        <Text style={styles.closeButtonText}>Fermer</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </>
                        )}
                    </View>
                </View>
            </Modal>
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
        marginBottom: 24,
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
        backgroundColor: COLORS.primary.soft,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerIcon: {
        fontSize: 28,
    },
    activeBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: BORDER_RADIUS.full,
    },
    activeBadgeText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: COLORS.text.primary,
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    date: {
        fontSize: 15,
        color: COLORS.text.secondary,
        marginBottom: 16,
        textTransform: 'capitalize',
    },
    doctorRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.background.glass,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: BORDER_RADIUS.lg,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
    },
    doctorIcon: {
        fontSize: 20,
        marginRight: 10,
    },
    doctorInfo: {
        flex: 1,
    },
    doctor: {
        fontSize: 16,
        color: COLORS.text.primary,
        fontWeight: '600',
    },
    doctorSpecialite: {
        fontSize: 12,
        color: COLORS.text.muted,
        marginTop: 2,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        marginTop: 8,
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
    },
    medName: {
        fontSize: 17,
        fontWeight: '700',
        color: COLORS.text.primary,
        marginBottom: 2,
    },
    medForme: {
        fontSize: 13,
        color: COLORS.text.secondary,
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
    instructionContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    instructionItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    instructionIcon: {
        fontSize: 20,
        marginRight: 10,
    },
    instructionLabel: {
        fontSize: 11,
        color: COLORS.text.muted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    instructionValue: {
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
    tapHint: {
        fontSize: 12,
        color: COLORS.text.muted,
        marginBottom: 12,
        fontStyle: 'italic',
    },
    viewMoreRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: COLORS.background.glassBorder,
    },
    viewMoreText: {
        fontSize: 13,
        color: COLORS.primary.main,
        fontWeight: '600',
    },
    viewMoreIcon: {
        fontSize: 14,
        color: COLORS.primary.main,
        marginLeft: 6,
    },
    disabledButtonContainer: {
        alignItems: 'center',
    },
    disabledButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.background.card,
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: BORDER_RADIUS.lg,
        borderWidth: 2,
        borderColor: COLORS.status.warning.main,
        width: '100%',
    },
    disabledIcon: {
        fontSize: 20,
        color: COLORS.status.warning.main,
        marginRight: 10,
    },
    disabledText: {
        fontSize: 16,
        color: COLORS.status.warning.main,
        fontWeight: '700',
    },
    disabledHint: {
        fontSize: 12,
        color: COLORS.text.muted,
        marginTop: 8,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: COLORS.background.card,
        borderRadius: BORDER_RADIUS.xl,
        width: width - 40,
        maxWidth: 400,
        overflow: 'hidden',
        ...SHADOWS.large,
    },
    modalHeader: {
        padding: 24,
        alignItems: 'center',
    },
    modalIconWrapper: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    modalIcon: {
        fontSize: 36,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 4,
    },
    modalSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        textAlign: 'center',
    },
    modalBody: {
        padding: 20,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    detailItem: {
        flex: 1,
        alignItems: 'center',
        padding: 12,
        backgroundColor: COLORS.background.glass,
        borderRadius: BORDER_RADIUS.lg,
        marginHorizontal: 4,
    },
    detailIcon: {
        fontSize: 24,
        marginBottom: 8,
    },
    detailLabel: {
        fontSize: 11,
        color: COLORS.text.muted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    detailValue: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text.primary,
    },
    instructionsBox: {
        backgroundColor: COLORS.primary.soft,
        padding: 16,
        borderRadius: BORDER_RADIUS.lg,
        marginTop: 8,
    },
    instructionsTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.primary.main,
        marginBottom: 8,
    },
    instructionsText: {
        fontSize: 14,
        color: COLORS.text.secondary,
        lineHeight: 20,
    },
    warningBox: {
        backgroundColor: COLORS.status.warning.bg,
        padding: 16,
        borderRadius: BORDER_RADIUS.lg,
        marginTop: 12,
    },
    warningTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.status.warning.main,
        marginBottom: 8,
    },
    warningText: {
        fontSize: 14,
        color: COLORS.text.secondary,
        lineHeight: 20,
    },
    closeButton: {
        padding: 16,
    },
    closeButtonGradient: {
        paddingVertical: 14,
        borderRadius: BORDER_RADIUS.lg,
        alignItems: 'center',
    },
    closeButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#fff',
    },
});

export default OrdonnanceDetailScreen;
