import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { MotiView } from '../../components/common/MotiWrapper';
import { useCommande } from '../../context/CommandeContext';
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
            <TouchableOpacity onPress={() => navigation.navigate('CommandeDetail', { commande: item })}>
                <Card style={styles.card}>
                    <View style={styles.row}>
                        <View>
                            <Text style={styles.dateLabel}>Date de commande</Text>
                            <Text style={styles.date}>{new Date(item.dateCreation).toLocaleDateString()}</Text>
                        </View>
                        <Badge status={item.status} />
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.pharmaContainer}>
                        <Text style={styles.pharmaLabel}>Pharmacie</Text>
                        <Text style={styles.pharma}>
                            {item.pharmacienId === 'u_pharma_1' ? 'Pharmacie Centrale' : 'Pharmacie du Port'}
                        </Text>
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
            >
                <Text style={styles.title}>Mes Commandes</Text>
            </MotiView>

            {loading ? (
                <Text style={styles.loadingText}>Chargement...</Text>
            ) : (
                <FlatList
                    data={commandes}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={<Text style={styles.empty}>Aucune commande en cours.</Text>}
                />
            )}
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#fff',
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
    dateLabel: {
        fontSize: 12,
        color: '#b8b8d1',
        marginBottom: 2,
    },
    date: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        marginBottom: 15,
    },
    pharmaContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    pharmaLabel: {
        fontSize: 14,
        color: '#b8b8d1',
    },
    pharma: {
        color: '#4CAF50',
        fontWeight: 'bold',
        fontSize: 14,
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

export default CommandeListScreen;
