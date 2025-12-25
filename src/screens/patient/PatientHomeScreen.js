import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useOrdonnance } from '../../context/OrdonnanceContext';
import { useAuth } from '../../context/AuthContext';
import { COLORS, SHADOWS, BORDER_RADIUS, GRADIENTS } from '../../theme/colors';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import ScreenWrapper from '../../components/common/ScreenWrapper';
import FloatingChatButton from '../../components/chatbot/FloatingChatButton';
import { MotiView, MotiText } from '../../components/common/MotiWrapper';
import { LinearGradient } from 'expo-linear-gradient';

const PatientHomeScreen = ({ navigation }) => {
    const { ordonnances, loadOrdonnances, loading } = useOrdonnance();
    const { logout, user } = useAuth();

    useEffect(() => {
        loadOrdonnances();
    }, []);

    const renderItem = ({ item, index }) => (
        <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: index * 100, type: 'spring' }}
        >
            <TouchableOpacity 
                onPress={() => navigation.navigate('OrdonnanceDetail', { ordonnance: item })}
                activeOpacity={0.9}
            >
                <Card style={styles.card} variant="elevated">
                    <View style={styles.cardHeader}>
                        <View style={styles.dateContainer}>
                            <Text style={styles.dateLabel}>Date</Text>
                            <Text style={styles.date}>{new Date(item.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}</Text>
                        </View>
                        <LinearGradient
                            colors={GRADIENTS.success}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.statusBadge}
                        >
                            <Text style={styles.statusIcon}>✓</Text>
                            <Text style={styles.statusText}>Active</Text>
                        </LinearGradient>
                    </View>
                    <View style={styles.cardDivider} />
                    <View style={styles.cardBody}>
                        <View style={styles.doctorRow}>
                            <Text style={styles.doctorIcon}>👨‍⚕️</Text>
                            <Text style={styles.doctor}>Dr. {item.medecin}</Text>
                        </View>
                        <View style={styles.medCountContainer}>
                            <Text style={styles.medCountIcon}>💊</Text>
                            <Text style={styles.medCount}>{item.medicaments.length} médicaments prescrits</Text>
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
                            colors={GRADIENTS.primary}
                            style={styles.avatar}
                        >
                            <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase()}</Text>
                        </LinearGradient>
                    </View>
                    <View>
                        <Text style={styles.greeting}>Bonjour 👋</Text>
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
                    colors={['rgba(102, 126, 234, 0.15)', 'rgba(118, 75, 162, 0.1)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.statsCard}
                >
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{ordonnances.length}</Text>
                        <Text style={styles.statLabel}>Ordonnances</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <TouchableOpacity 
                        style={styles.statItem}
                        onPress={() => navigation.navigate('CommandeList')}
                    >
                        <Text style={styles.statIcon}>📦</Text>
                        <Text style={styles.statLabel}>Mes Commandes</Text>
                    </TouchableOpacity>
                </LinearGradient>
            </MotiView>

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Mes Ordonnances</Text>
                <View style={styles.sectionBadge}>
                    <Text style={styles.sectionBadgeText}>{ordonnances.length}</Text>
                </View>
            </View>

            {loading ? (
                <View style={styles.loadingContainer}>
                    <Text style={styles.loadingText}>Chargement...</Text>
                </View>
            ) : (
                <FlatList
                    data={ordonnances}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyIcon}>📋</Text>
                            <Text style={styles.emptyTitle}>Aucune ordonnance</Text>
                            <Text style={styles.emptySubtitle}>Vos ordonnances apparaîtront ici</Text>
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
    greeting: {
        fontSize: 14,
        color: COLORS.text.secondary,
        marginBottom: 2,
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
        fontSize: 32,
        fontWeight: '800',
        color: COLORS.primary.main,
        marginBottom: 4,
    },
    statIcon: {
        fontSize: 28,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 13,
        color: COLORS.text.secondary,
        fontWeight: '500',
    },
    statDivider: {
        width: 1,
        backgroundColor: COLORS.background.glassBorder,
        marginHorizontal: 16,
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
        backgroundColor: COLORS.primary.main,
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
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },
    dateContainer: {},
    dateLabel: {
        fontSize: 11,
        color: COLORS.text.muted,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 2,
    },
    date: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text.primary,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: BORDER_RADIUS.full,
    },
    statusIcon: {
        color: '#fff',
        fontSize: 12,
        marginRight: 4,
    },
    statusText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    cardDivider: {
        height: 1,
        backgroundColor: COLORS.background.glassBorder,
        marginBottom: 14,
    },
    cardBody: {
        marginBottom: 12,
    },
    doctorRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    doctorIcon: {
        fontSize: 18,
        marginRight: 10,
    },
    doctor: {
        fontSize: 16,
        color: COLORS.text.primary,
        fontWeight: '600',
    },
    medCountContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    medCountIcon: {
        fontSize: 16,
        marginRight: 10,
    },
    medCount: {
        fontSize: 14,
        color: COLORS.text.secondary,
    },
    cardFooter: {
        alignItems: 'flex-end',
    },
    viewDetails: {
        color: COLORS.primary.main,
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

export default PatientHomeScreen;
