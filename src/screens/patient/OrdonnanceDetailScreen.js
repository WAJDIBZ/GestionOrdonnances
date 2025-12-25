import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from '../../components/common/MotiWrapper';
import { COLORS, SHADOWS, BORDER_RADIUS, GRADIENTS } from '../../theme/colors';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const OrdonnanceDetailScreen = ({ route, navigation }) => {
    const { ordonnance } = route.params;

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
                            <LinearGradient
                                colors={GRADIENTS.success}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.activeBadge}
                            >
                                <Text style={styles.activeBadgeText}>ACTIVE</Text>
                            </LinearGradient>
                        </View>
                        <Text style={styles.title}>Ordonnance</Text>
                        <Text style={styles.date}>{new Date(ordonnance.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</Text>
                        <View style={styles.doctorRow}>
                            <Text style={styles.doctorIcon}>👨‍⚕️</Text>
                            <Text style={styles.doctor}>Dr. {ordonnance.medecin}</Text>
                        </View>
                    </Card>
                </MotiView>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Médicaments prescrits</Text>
                    <View style={styles.countBadge}>
                        <Text style={styles.countText}>{ordonnance.medicaments?.length || 0}</Text>
                    </View>
                </View>

                {(ordonnance.medicaments || []).map((med, index) => (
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
                        </Card>
                    </MotiView>
                ))}
            </ScrollView>

            <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ delay: 400, type: 'spring' }}
                style={styles.footer}
            >
                <Button
                    title="Commander cette ordonnance"
                    onPress={() => navigation.navigate('CommandeCreate', { ordonnance })}
                    variant="success"
                    size="large"
                    icon="🛒"
                    glow
                />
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
    doctor: {
        fontSize: 16,
        color: COLORS.text.primary,
        fontWeight: '600',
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
});

export default OrdonnanceDetailScreen;
