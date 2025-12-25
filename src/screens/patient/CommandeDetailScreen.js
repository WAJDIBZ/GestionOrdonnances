import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from '../../components/common/MotiWrapper';
import { COLORS, SHADOWS, BORDER_RADIUS, GRADIENTS } from '../../theme/colors';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const CommandeDetailScreen = ({ route, navigation }) => {
    const { commande } = route.params;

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
                            <Badge status={commande.status} />
                        </View>
                        <Text style={styles.headerLabel}>COMMANDE</Text>
                        <Text style={styles.title}>#{commande.id.slice(-4)}</Text>
                        
                        <View style={styles.divider} />
                        
                        <View style={styles.infoGrid}>
                            <View style={styles.infoItem}>
                                <Text style={styles.infoIcon}>📅</Text>
                                <View>
                                    <Text style={styles.infoLabel}>Date</Text>
                                    <Text style={styles.infoValue}>
                                        {new Date(commande.dateCreation).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.infoItem}>
                                <Text style={styles.infoIcon}>🕐</Text>
                                <View>
                                    <Text style={styles.infoLabel}>Heure</Text>
                                    <Text style={styles.infoValue}>
                                        {new Date(commande.dateCreation).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                                    </Text>
                                </View>
                            </View>
                        </View>
                        
                        <View style={styles.addressContainer}>
                            <Text style={styles.addressIcon}>📍</Text>
                            <View style={styles.addressContent}>
                                <Text style={styles.addressLabel}>Adresse de livraison</Text>
                                <Text style={styles.addressValue}>{commande.adresseLivraison}</Text>
                            </View>
                        </View>
                    </Card>
                </MotiView>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Médicaments commandés</Text>
                    <View style={styles.countBadge}>
                        <Text style={styles.countText}>{commande.medicaments?.length || 0}</Text>
                    </View>
                </View>

                {(commande.medicaments || []).map((med, index) => (
                    <MotiView
                        key={index}
                        from={{ opacity: 0, translateX: -20 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        transition={{ delay: index * 100 + 200, type: 'spring' }}
                    >
                        <Card style={styles.medCard} variant="elevated">
                            <View style={styles.medHeader}>
                                <View style={styles.medIconWrapper}>
                                    <Text style={styles.medIcon}>💊</Text>
                                </View>
                                <Text style={styles.medName}>{med.nom}</Text>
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
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.background.glassBorder,
        marginVertical: 16,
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
    addressContainer: {
        flexDirection: 'row',
        backgroundColor: COLORS.background.glass,
        padding: 14,
        borderRadius: BORDER_RADIUS.lg,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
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
        lineHeight: 22,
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
        paddingBottom: 30,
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
    medName: {
        fontWeight: '700',
        fontSize: 18,
        color: COLORS.text.primary,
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
});

export default CommandeDetailScreen;
