import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from '../../components/common/MotiWrapper';
import { useMedicament } from '../../context/MedicamentContext';
import { COLORS, SHADOWS, BORDER_RADIUS, GRADIENTS } from '../../theme/colors';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const MedicamentListScreen = ({ navigation }) => {
    const { medicaments, loadMedicaments, deleteMedicament, loading } = useMedicament();

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            loadMedicaments();
        });
        return unsubscribe;
    }, [navigation]);

    const handleDelete = async (id) => {
        Alert.alert(
            "Confirmation",
            "Voulez-vous vraiment supprimer ce médicament ?",
            [
                { text: "Annuler", style: "cancel" },
                {
                    text: "Supprimer",
                    style: "destructive",
                    onPress: async () => await deleteMedicament(id)
                }
            ]
        );
    };

    const getStockStatus = (stock) => {
        if (stock <= 5) return { color: COLORS.status.error.text, bg: COLORS.status.error.bg, label: 'Critique' };
        if (stock <= 20) return { color: COLORS.status.warning.text, bg: COLORS.status.warning.bg, label: 'Faible' };
        return { color: COLORS.status.success.text, bg: COLORS.status.success.bg, label: 'OK' };
    };

    const renderItem = ({ item, index }) => {
        const stockStatus = getStockStatus(item.qteStock);
        
        return (
            <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ delay: index * 50, type: 'spring' }}
            >
                <Card style={styles.card} variant="elevated">
                    <View style={styles.cardContent}>
                        <View style={styles.medIconWrapper}>
                            <Text style={styles.medIcon}>💊</Text>
                        </View>
                        <View style={styles.infoContainer}>
                            <Text style={styles.name}>{item.nom}</Text>
                            <Text style={styles.details}>{item.dosage} • {item.forme}</Text>
                            <View style={styles.stockRow}>
                                <View style={[styles.stockBadge, { backgroundColor: stockStatus.bg }]}>
                                    <Text style={[styles.stockValue, { color: stockStatus.color }]}>{item.qteStock}</Text>
                                    <Text style={[styles.stockLabel, { color: stockStatus.color }]}>en stock</Text>
                                </View>
                                <View style={[styles.statusIndicator, { backgroundColor: stockStatus.bg }]}>
                                    <Text style={[styles.statusText, { color: stockStatus.color }]}>{stockStatus.label}</Text>
                                </View>
                            </View>
                        </View>
                        <View style={styles.actions}>
                            <TouchableOpacity
                                onPress={() => navigation.navigate('MedicamentForm', { medicament: item })}
                                style={styles.editBtn}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.editIcon}>✏️</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => handleDelete(item.id)}
                                style={styles.deleteBtn}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.deleteIcon}>🗑️</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Card>
            </MotiView>
        );
    };

    const totalStock = medicaments.reduce((sum, m) => sum + m.qteStock, 0);
    const lowStockCount = medicaments.filter(m => m.qteStock <= 20).length;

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
                <View style={styles.headerContent}>
                    <Text style={styles.titleLabel}>GESTION</Text>
                    <Text style={styles.title}>Stock Médicaments</Text>
                </View>
                <Button
                    title="+ Ajouter"
                    onPress={() => navigation.navigate('MedicamentForm')}
                    variant="success"
                    size="small"
                />
            </MotiView>

            <MotiView
                from={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 150, type: 'spring' }}
                style={styles.statsContainer}
            >
                <LinearGradient
                    colors={['rgba(76, 217, 100, 0.15)', 'rgba(52, 199, 89, 0.1)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.statsCard}
                >
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{medicaments.length}</Text>
                        <Text style={styles.statLabel}>Références</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{totalStock}</Text>
                        <Text style={styles.statLabel}>Total stock</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={[styles.statNumber, lowStockCount > 0 && { color: COLORS.status.warning.text }]}>{lowStockCount}</Text>
                        <Text style={styles.statLabel}>Stock faible</Text>
                    </View>
                </LinearGradient>
            </MotiView>

            {loading ? (
                <View style={styles.loadingContainer}>
                    <Text style={styles.loadingText}>Chargement...</Text>
                </View>
            ) : (
                <FlatList
                    data={medicaments}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyIcon}>📦</Text>
                            <Text style={styles.emptyTitle}>Aucun médicament</Text>
                            <Text style={styles.emptySubtitle}>Ajoutez votre premier médicament</Text>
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
        marginBottom: 20,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.background.glass,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
    },
    backIcon: {
        fontSize: 24,
        color: COLORS.text.primary,
    },
    headerContent: {
        flex: 1,
    },
    titleLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.secondary.main,
        letterSpacing: 1.5,
        marginBottom: 2,
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        color: COLORS.text.primary,
        letterSpacing: -0.5,
    },
    statsContainer: {
        marginBottom: 24,
    },
    statsCard: {
        flexDirection: 'row',
        borderRadius: BORDER_RADIUS.xl,
        padding: 18,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 24,
        fontWeight: '800',
        color: COLORS.status.success.text,
        marginBottom: 2,
    },
    statLabel: {
        fontSize: 11,
        color: COLORS.text.secondary,
        fontWeight: '500',
    },
    statDivider: {
        width: 1,
        backgroundColor: COLORS.background.glassBorder,
        marginHorizontal: 12,
    },
    list: {
        paddingBottom: 20,
    },
    card: {
        marginBottom: 14,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    medIconWrapper: {
        width: 52,
        height: 52,
        borderRadius: 14,
        backgroundColor: COLORS.status.success.bg,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    medIcon: {
        fontSize: 26,
    },
    infoContainer: {
        flex: 1,
    },
    name: {
        fontSize: 17,
        fontWeight: '700',
        color: COLORS.text.primary,
        marginBottom: 2,
    },
    details: {
        color: COLORS.text.secondary,
        fontSize: 13,
        marginBottom: 8,
    },
    stockRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    stockBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: BORDER_RADIUS.md,
        marginRight: 8,
    },
    stockValue: {
        fontWeight: '700',
        fontSize: 14,
        marginRight: 4,
    },
    stockLabel: {
        fontSize: 12,
    },
    statusIndicator: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: BORDER_RADIUS.sm,
    },
    statusText: {
        fontSize: 10,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    actions: {
        flexDirection: 'column',
        alignItems: 'center',
    },
    editBtn: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: COLORS.primary.soft,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    deleteBtn: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: COLORS.status.error.bg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    editIcon: {
        fontSize: 18,
    },
    deleteIcon: {
        fontSize: 18,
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

export default MedicamentListScreen;
