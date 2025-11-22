import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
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

    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => navigation.navigate('CommandeDetail', { commande: item })}>
            <Card style={styles.card}>
                <View style={styles.row}>
                    <Text style={styles.date}>{new Date(item.dateCreation).toLocaleDateString()}</Text>
                    <Badge status={item.status} />
                </View>
                <Text style={styles.pharma}>Pharmacie : {item.pharmacienId === 'u_pharma_1' ? 'Pharmacie Centrale' : 'Pharmacie du Port'}</Text>
            </Card>
        </TouchableOpacity>
    );

    return (
        <ScreenWrapper>
            <Text style={styles.title}>Mes Commandes</Text>
            {loading ? (
                <Text>Chargement...</Text>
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
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    list: {
        paddingBottom: 20,
    },
    card: {
        marginBottom: 10,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    date: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#555',
    },
    pharma: {
        color: '#666',
    },
    empty: {
        textAlign: 'center',
        marginTop: 40,
        color: '#999',
    },
});

export default CommandeListScreen;
