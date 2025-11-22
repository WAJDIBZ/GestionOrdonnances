import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useOrdonnance } from '../../context/OrdonnanceContext';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const PatientHomeScreen = ({ navigation }) => {
    const { ordonnances, loadOrdonnances, loading } = useOrdonnance();
    const { logout, user } = useAuth();

    useEffect(() => {
        loadOrdonnances();
    }, []);

    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => navigation.navigate('OrdonnanceDetail', { ordonnance: item })}>
            <Card style={styles.card}>
                <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
                <Text style={styles.doctor}>Dr. {item.medecin}</Text>
                <Text style={styles.medCount}>{item.medicaments.length} médicaments</Text>
            </Card>
        </TouchableOpacity>
    );

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <Text style={styles.welcome}>Bonjour, {user?.name}</Text>
                <Button title="Déconnexion" onPress={logout} variant="danger" style={styles.logoutBtn} textStyle={{ fontSize: 12 }} />
            </View>

            <View style={styles.actions}>
                <Button
                    title="Mes Commandes"
                    onPress={() => navigation.navigate('CommandeList')}
                    variant="secondary"
                />
            </View>

            <Text style={styles.sectionTitle}>Mes Ordonnances</Text>

            {loading ? (
                <Text>Chargement...</Text>
            ) : (
                <FlatList
                    data={ordonnances}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={<Text style={styles.empty}>Aucune ordonnance trouvée.</Text>}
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
        fontSize: 20,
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
    date: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2E7D32',
    },
    doctor: {
        fontSize: 14,
        color: '#555',
        marginTop: 4,
    },
    medCount: {
        fontSize: 12,
        color: '#888',
        marginTop: 4,
    },
    empty: {
        textAlign: 'center',
        marginTop: 40,
        color: '#999',
    },
});

export default PatientHomeScreen;
