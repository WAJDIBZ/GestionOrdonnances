import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from '../../components/common/MotiWrapper';
import { useCommande } from '../../context/CommandeContext';
import { useAuth } from '../../context/AuthContext';
import { getPatientName } from '../../services/auth.service';
import { COLORS, SHADOWS, BORDER_RADIUS, GRADIENTS } from '../../theme/colors';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ScreenWrapper from '../../components/common/ScreenWrapper';
import FloatingChatButton from '../../components/chatbot/FloatingChatButton';

const PharmacienHomeScreen = ({ navigation }) => {
    const { commandes, loadCommandes, loading } = useCommande();
    const { logout, user } = useAuth();

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            loadCommandes();
        });
        return unsubscribe;
    }, [navigation]);

    const pendingCount = commandes.filter(c => c.status === 'en_attente').length;
    const validatedCount = commandes.filter(c => c.status === 'validee').length;

    const renderItem = ({ item, index }) => (
        <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: index * 100, type: 'spring' }}
        >
            <TouchableOpacity 
                onPress={() => navigation.navigate('PharmacienCommandeDetail', { commande: item })}
                activeOpacity={0.9}
            >
                <Card style={styles.card} variant="elevated">
                    <View style={styles.row}>
                        <View style={styles.orderIdContainer}>
                            <View style={styles.orderIconWrapper}>
                                <Text style={styles.orderIcon}>📦</Text>
                            </View>
                            <View>
                                <Text style={styles.orderIdLabel}>COMMANDE</Text>
                                <Text style={styles.orderId}>#{item.id.slice(-4)}</Text>
                            </View>
                        </View>
                        <Badge status={item.status} />
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.detailsRow}>
                        <View style={styles.detailItem}>
                            <Text style={styles.detailIcon}>📅</Text>
                            <View>
                                <Text style={styles.label}>Date</Text>
                                <Text style={styles.value}>{new Date(item.dateCreation).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}</Text>
                            </View>
                        </View>
                        <View style={[styles.detailItem, { justifyContent: 'flex-end' }]}>
                            <Text style={styles.detailIcon}>👤</Text>
                            <View style={{ alignItems: 'flex-end' }}>
                                <Text style={styles.label}>Patient</Text>
                                <Text style={styles.value}>{getPatientName(item.patientId)}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.cardFooter}>
                        <Text style={styles.viewDetails}>Voir les détails →</Text>
                    </View>
                </Card>
            </TouchableOpacity>
        </MotiView>
    );

    return (
        <ScreenWrapper>
            <MotiView
                from={{ opacity: 0, translateY: -20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'spring' }}
                style={styles.header}
            >
                <View style={styles.userInfo}>
                    <View style={styles.avatarContainer}>
                        <LinearGradient
                            colors={GRADIENTS.success}
                            style={styles.avatar}
                        >
                            <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase()}</Text>
                        </LinearGradient>
                    </View>
                    <View>
                        <View style={styles.roleBadge}>
                            <Text style={styles.roleLabel}>PHARMACIEN</Text>
                        </View>
                        <Text style={styles.welcome}>{user?.name}</Text>
                    </View>
                </View>
                <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
                    <Text style={styles.logoutIcon}>🚪</Text>
                </TouchableOpacity>
            </MotiView>

            <MotiView
                from={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 200, type: 'spring' }}
                style={styles.statsContainer}
            >
                <LinearGradient
                    colors={['rgba(76, 217, 100, 0.15)', 'rgba(52, 199, 89, 0.1)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.statsCard}
                >
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{pendingCount}</Text>
                        <Text style={styles.statLabel}>En attente</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={[styles.statNumber, { color: COLORS.status.success.text }]}>{validatedCount}</Text>
                        <Text style={styles.statLabel}>Validées</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <TouchableOpacity 
                        style={styles.statItem}
                        onPress={() => navigation.navigate('MedicamentList')}
                    >
                        <Text style={styles.statIcon}>💊</Text>
                        <Text style={styles.statLabel}>Stock</Text>
                    </TouchableOpacity>
                </LinearGradient>
            </MotiView>

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Commandes à traiter</Text>
                <View style={styles.sectionBadge}>
                    <Text style={styles.sectionBadgeText}>{commandes.length}</Text>
                </View>
            </View>

            {loading ? (
                <View style={styles.loadingContainer}>
                    <Text style={styles.loadingText}>Chargement...</Text>
                </View>
            ) : (
                <FlatList
                    data={commandes}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyIcon}>📭</Text>
                            <Text style={styles.emptyTitle}>Aucune commande</Text>
                            <Text style={styles.emptySubtitle}>Les nouvelles commandes apparaîtront ici</Text>
                        </View>
                    }
                />
            )}
            <FloatingChatButton />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarContainer: {
        marginRight: 14,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        ...SHADOWS.medium,
    },
    avatarText: {
        color: '#fff',
        fontSize: 22,
        fontWeight: '700',
    },
    roleBadge: {
        backgroundColor: COLORS.status.success.bg,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: BORDER_RADIUS.sm,
        alignSelf: 'flex-start',
        marginBottom: 4,
    },
    roleLabel: {
        fontSize: 10,
        color: COLORS.status.success.text,
        fontWeight: '700',
        letterSpacing: 1,
    },
    welcome: {
        fontSize: 22,
        fontWeight: '700',
        color: COLORS.text.primary,
        letterSpacing: -0.3,
    },
    logoutBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.status.error.bg,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: COLORS.status.error.border,
    },
    logoutIcon: {
        fontSize: 20,
    },
    statsContainer: {
        marginBottom: 28,
    },
    statsCard: {
        flexDirection: 'row',
        borderRadius: BORDER_RADIUS.xl,
        padding: 20,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 28,
        fontWeight: '800',
        color: COLORS.status.warning.text,
        marginBottom: 4,
    },
    statIcon: {
        fontSize: 26,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        color: COLORS.text.secondary,
        fontWeight: '500',
    },
    statDivider: {
        width: 1,
        backgroundColor: COLORS.background.glassBorder,
        marginHorizontal: 12,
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
    sectionBadge: {
        backgroundColor: COLORS.secondary.main,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: BORDER_RADIUS.full,
        marginLeft: 10,
    },
    sectionBadgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '700',
    },
    list: {
        paddingBottom: 100,
    },
    card: {
        marginBottom: 16,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },
    orderIdContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    orderIconWrapper: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: COLORS.primary.soft,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    orderIcon: {
        fontSize: 20,
    },
    orderIdLabel: {
        fontSize: 10,
        color: COLORS.text.muted,
        letterSpacing: 1,
        marginBottom: 2,
    },
    orderId: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text.primary,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.background.glassBorder,
        marginBottom: 14,
    },
    detailsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailIcon: {
        fontSize: 16,
        marginRight: 8,
    },
    label: {
        fontSize: 11,
        color: COLORS.text.muted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    value: {
        fontSize: 14,
        color: COLORS.text.primary,
        fontWeight: '600',
    },
    cardFooter: {
        alignItems: 'flex-end',
    },
    viewDetails: {
        color: COLORS.secondary.main,
        fontSize: 13,
        fontWeight: '600',
    },
    loadingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 60,
    },
    loadingText: {
        color: COLORS.text.secondary,
        fontSize: 16,
    },
    emptyContainer: {
        alignItems: 'center',
        paddingTop: 60,
    },
    emptyIcon: {
        fontSize: 60,
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.text.primary,
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 15,
        color: COLORS.text.secondary,
    },
});

export default PharmacienHomeScreen;
