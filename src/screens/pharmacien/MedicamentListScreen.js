import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { MotiView } from '../../components/common/MotiWrapper';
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

    const renderItem = ({ item, index }) => (
        <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: index * 50, type: 'spring' }}
        >
            <Card style={styles.card}>
                <View style={styles.row}>
                    <View style={styles.infoContainer}>
                        <Text style={styles.name}>{item.nom}</Text>
                        <Text style={styles.details}>{item.dosage} • {item.forme}</Text>
                        <View style={styles.stockBadge}>
                            <Text style={styles.stockLabel}>Stock : </Text>
                            <Text style={styles.stockValue}>{item.qteStock}</Text>
                        </View>
                    </View>
                    <View style={styles.actions}>
                        <TouchableOpacity
                            onPress={() => navigation.navigate('MedicamentForm', { medicament: item })}
                            style={styles.iconBtn}
                        >
                            <Text style={styles.editIcon}>✏️</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => handleDelete(item.id)}
                            style={styles.iconBtn}
                        >
                            <Text style={styles.deleteIcon}>🗑️</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Card>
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
                <Text style={styles.title}>Stock Médicaments</Text>
                <Button
                    title="+ Ajouter"
                    onPress={() => navigation.navigate('MedicamentForm')}
                    style={styles.addBtn}
                    textStyle={{ fontSize: 14 }}
                />
            </MotiView>

            {loading ? (
                <Text style={styles.loadingText}>Chargement...</Text>
            ) : (
                <FlatList
                    data={medicaments}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={<Text style={styles.empty}>Aucun médicament en stock.</Text>}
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
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    addBtn: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: '#4CAF50',
    },
    list: {
        paddingBottom: 20,
    },
    card: {
        marginBottom: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    infoContainer: {
        flex: 1,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 4,
    },
    details: {
        color: '#b8b8d1',
        fontSize: 14,
        marginBottom: 8,
    },
    stockBadge: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    stockLabel: {
        color: '#b8b8d1',
        fontSize: 12,
    },
    stockValue: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 12,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBtn: {
        padding: 8,
        marginLeft: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 20,
    },
    editIcon: {
        fontSize: 18,
    },
    deleteIcon: {
        fontSize: 18,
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

export default MedicamentListScreen;
