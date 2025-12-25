import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from '../../components/common/MotiWrapper';
import { useCommande } from '../../context/CommandeContext';
import { COLORS, SHADOWS, BORDER_RADIUS, GRADIENTS } from '../../theme/colors';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const CommandeListScreen = ({ navigation }) => {
    const { commandes, loadCommandes, loading } = useCommande();

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            loadCommandes();
        });
        return unsubscribe;
    }, [navigation]);

    const renderItem = ({ item, index }) => (
        <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: index * 100, type: 'spring' }}
        >
            <TouchableOpacity 
                onPress={() => navigation.navigate('CommandeDetail', { commande: item })}
                activeOpacity={0.9}
            >
                <Card style={styles.card} variant="elevated">
                    <View style={styles.row}>
                        <View style={styles.orderInfo}>
                            <View style={styles.orderIconWrapper}>
                                <Text style={styles.orderIcon}>📦</Text>
                            </View>
                            <View>
                                <Text style={styles.orderLabel}>COMMANDE</Text>
                                <Text style={styles.orderId}>#{item.id.slice(-4)}</Text>
                            </View>
                        </View>
                        <Badge status={item.status} />
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.detailsGrid}>
                        <View style={styles.detailItem}>
                            <Text style={styles.detailIcon}>📅</Text>
                            <View>
                                <Text style={styles.detailLabel}>Date</Text>
                                <Text style={styles.detailValue}>
                                    {new Date(item.dateCreation).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                                </Text>
                            </View>
                        </View>
                        <View style={[styles.detailItem, { justifyContent: 'flex-end' }]}>
                            <Text style={styles.detailIcon}>🏥</Text>
                            <View style={{ alignItems: 'flex-end' }}>
                                <Text style={styles.detailLabel}>Pharmacie</Text>
                                <Text style={styles.pharmaName}>
                                    {item.pharmacienId === 'u_pharma_1' ? 'Centrale' : 'Du Port'}
                                </Text>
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
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <View>
                    <Text style={styles.titleLabel}>VOS COMMANDES</Text>
                    <Text style={styles.title}>Historique</Text>
                </View>
                <View style={styles.countBadge}>
                    <Text style={styles.countText}>{commandes.length}</Text>
                </View>
            </MotiView>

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
                            <Text style={styles.emptySubtitle}>Vos commandes apparaîtront ici</Text>
                        </View>
                    }
                />
            )}
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.background.glass,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
    },
    backIcon: {
        fontSize: 24,
        color: COLORS.text.primary,
    },
    titleLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.primary.main,
        letterSpacing: 1.5,
        marginBottom: 2,
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        color: COLORS.text.primary,
        letterSpacing: -0.5,
    },
    countBadge: {
        marginLeft: 'auto',
        backgroundColor: COLORS.primary.main,
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        ...SHADOWS.small,
    },
    countText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    list: {
        paddingBottom: 20,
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
    orderInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    orderIconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: COLORS.primary.soft,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    orderIcon: {
        fontSize: 22,
    },
    orderLabel: {
        fontSize: 10,
        fontWeight: '700',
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
    detailsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailIcon: {
        fontSize: 18,
        marginRight: 10,
    },
    detailLabel: {
        fontSize: 11,
        color: COLORS.text.muted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    detailValue: {
        fontSize: 14,
        color: COLORS.text.primary,
        fontWeight: '600',
    },
    pharmaName: {
        fontSize: 14,
        color: COLORS.status.success.text,
        fontWeight: '700',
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

export default CommandeListScreen;
