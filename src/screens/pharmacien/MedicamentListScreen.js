import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useMedicament } from '../../context/MedicamentContext';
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
        await deleteMedicament(id);
    };

    const renderItem = ({ item }) => (
        <Card style={styles.card}>
            <View style={styles.row}>
                <View>
                    <Text style={styles.name}>{item.nom}</Text>
                    <Text style={styles.details}>{item.dosage} - {item.forme}</Text>
                    <Text style={styles.stock}>Stock: {item.qteStock}</Text>
                </View>
                <View style={styles.actions}>
                    <TouchableOpacity onPress={() => navigation.navigate('MedicamentForm', { medicament: item })}>
                        <Text style={styles.editBtn}>✏️</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleDelete(item.id)}>
                        <Text style={styles.deleteBtn}>🗑️</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Card>
    );

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <Text style={styles.title}>Stock Médicaments</Text>
                <Button
                    title="+ Ajouter"
                    onPress={() => navigation.navigate('MedicamentForm')}
                    style={styles.addBtn}
                    textStyle={{ fontSize: 14 }}
                />
            </View>

            {loading ? (
                <Text>Chargement...</Text>
            ) : (
                <FlatList
                    data={medicaments}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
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
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
    },
    addBtn: {
        paddingVertical: 8,
        paddingHorizontal: 16,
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
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    details: {
        color: '#666',
    },
    stock: {
        fontWeight: 'bold',
        color: '#2E7D32',
        marginTop: 4,
    },
    actions: {
        flexDirection: 'row',
    },
    editBtn: {
        fontSize: 20,
        marginRight: 15,
    },
    deleteBtn: {
        fontSize: 20,
        color: 'red',
    },
});

export default MedicamentListScreen;
