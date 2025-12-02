import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { MotiView } from '../../components/common/MotiWrapper';
import { useCommande } from '../../context/CommandeContext';
import { useAuth } from '../../context/AuthContext';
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

    const renderItem = ({ item, index }) => (
        <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: index * 100, type: 'spring' }}
        >
            <TouchableOpacity onPress={() => navigation.navigate('PharmacienCommandeDetail', { commande: item })}>
                <Card style={styles.card}>
                    <View style={styles.row}>
                        <View style={styles.orderIdContainer}>
                            <Text style={styles.orderIdLabel}>CMD</Text>
                            <Text style={styles.orderId}>#{item.id.slice(-4)}</Text>
                        </View>
                        <Badge status={item.status} />
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.detailsRow}>
                        <View>
                            <Text style={styles.label}>Date</Text>
                            <Text style={styles.value}>{new Date(item.dateCreation).toLocaleDateString()}</Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={styles.label}>Patient</Text>
                            <Text style={styles.value}>ID: {item.patientId}</Text>
                        </View>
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
                <View>
                    <Text style={styles.roleLabel}>Espace Pharmacien</Text>
                    <Text style={styles.welcome}>{user?.name}</Text>
                </View>
                <Button
                    title="Déconnexion"
                    onPress={logout}
                    variant="danger"
                    style={styles.logoutBtn}
                    textStyle={{ fontSize: 12 }}
                />
            </MotiView>

            <MotiView
                from={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 200, type: 'spring' }}
                style={styles.actions}
            >
                <Button
                    title="Gérer le Stock"
                    onPress={() => navigation.navigate('MedicamentList')}
                    variant="secondary"
                    style={styles.stockButton}
                />
            </MotiView>

            <Text style={styles.sectionTitle}>Commandes à traiter</Text>

            {loading ? (
                <Text style={styles.loadingText}>Chargement...</Text>
            ) : (
                <FlatList
                    data={commandes}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={<Text style={styles.empty}>Aucune commande en attente.</Text>}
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
        marginBottom: 30,
    },
    roleLabel: {
        fontSize: 14,
        color: '#4CAF50',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    welcome: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    logoutBtn: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        backgroundColor: 'rgba(255, 82, 82, 0.2)',
        borderWidth: 1,
        borderColor: 'rgba(255, 82, 82, 0.5)',
    },
    actions: {
        marginBottom: 30,
    },
    stockButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#fff',
        letterSpacing: 0.5,
    },
    list: {
        paddingBottom: 20,
    },
    card: {
        marginBottom: 15,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    orderIdContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    orderIdLabel: {
        fontSize: 12,
        color: '#b8b8d1',
        marginRight: 4,
    },
    orderId: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        marginBottom: 15,
    },
    detailsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    label: {
        fontSize: 12,
        color: '#b8b8d1',
        marginBottom: 4,
    },
    value: {
        fontSize: 14,
        color: '#e0e0e0',
        fontWeight: '500',
    },
    loadingText: {
        color: '#fff',
        textAlign: 'center',
        marginTop: 20,
    },
    empty: {
        textAlign: 'center',
        marginTop: 40,
        color: '#b8b8d1',
        fontSize: 16,
    },
});

export default PharmacienHomeScreen;
