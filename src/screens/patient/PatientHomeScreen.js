import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useOrdonnance } from '../../context/OrdonnanceContext';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import ScreenWrapper from '../../components/common/ScreenWrapper';
import FloatingChatButton from '../../components/chatbot/FloatingChatButton';
import { MotiView, MotiText } from '../../components/common/MotiWrapper';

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
            <TouchableOpacity onPress={() => navigation.navigate('OrdonnanceDetail', { ordonnance: item })}>
                <Card style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
                        <View style={styles.statusBadge}>
                            <Text style={styles.statusText}>Active</Text>
                        </View>
                    </View>
                    <Text style={styles.doctor}>Dr. {item.medecin}</Text>
                    <Text style={styles.medCount}>{item.medicaments.length} médicaments</Text>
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
                    <Text style={styles.greeting}>Bonjour,</Text>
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
                    title="Mes Commandes"
                    onPress={() => navigation.navigate('CommandeList')}
                    variant="secondary"
                    style={styles.actionButton}
                />
            </MotiView>

            <Text style={styles.sectionTitle}>Mes Ordonnances</Text>

            {loading ? (
                <Text style={styles.loadingText}>Chargement...</Text>
            ) : (
                <FlatList
                    data={ordonnances}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={
                        <Text style={styles.empty}>Aucune ordonnance trouvée.</Text>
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
        marginBottom: 30,
    },
    greeting: {
        fontSize: 16,
        color: '#b8b8d1',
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
    actionButton: {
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
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    date: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#4CAF50',
    },
    statusBadge: {
        backgroundColor: 'rgba(76, 175, 80, 0.2)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(76, 175, 80, 0.5)',
    },
    statusText: {
        color: '#4CAF50',
        fontSize: 12,
        fontWeight: 'bold',
    },
    doctor: {
        fontSize: 16,
        color: '#e0e0e0',
        marginBottom: 4,
    },
    medCount: {
        fontSize: 14,
        color: '#b8b8d1',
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

export default PatientHomeScreen;
