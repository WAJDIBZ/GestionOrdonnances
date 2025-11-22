import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useCommande } from '../../context/CommandeContext';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const PharmacienHomeScreen = ({ navigation }) => {
    const { commandes, loadCommandes, loading } = useCommande();
    const { logout, user } = useAuth();

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            loadCommandes();
        });
        return unsubscribe;
    }, [navigation]);

    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => navigation.navigate('PharmacienCommandeDetail', { commande: item })}>
            <Card style={styles.card}>
                <View style={styles.row}>
                    <Text style={styles.date}>Cmd #{item.id.slice(-4)}</Text>
                    <Badge status={item.status} />
                </View>
                <Text style={styles.dateText}>Du {new Date(item.dateCreation).toLocaleDateString()}</Text>
                <Text style={styles.patient}>Patient : {item.patientId}</Text>
            </Card>
        </TouchableOpacity>
    );

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <Text style={styles.welcome}>Pharmacien : {user?.name}</Text>
                <Button title="Déconnexion" onPress={logout} variant="danger" style={styles.logoutBtn} textStyle={{ fontSize: 12 }} />
            </View>

            <View style={styles.actions}>
                <Button
                    title="Gérer le Stock"
                    onPress={() => navigation.navigate('MedicamentList')}
                    variant="secondary"
                />
            </View>

            <Text style={styles.sectionTitle}>Commandes à traiter</Text>

            {loading ? (
                <Text>Chargement...</Text>
            ) : (
                <FlatList
                    data={commandes}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={<Text style={styles.empty}>Aucune commande.</Text>}
                />
            )}
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    welcome: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    logoutBtn: {
        paddingVertical: 8,
        paddingHorizontal: 12,
    },
    actions: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#444',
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
        color: '#333',
    },
    dateText: {
        color: '#666',
        marginBottom: 4,
    },
    patient: {
        color: '#555',
        fontStyle: 'italic',
    },
    empty: {
        textAlign: 'center',
        marginTop: 40,
        color: '#999',
    },
});

export default PharmacienHomeScreen;
