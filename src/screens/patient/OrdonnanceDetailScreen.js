import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { MotiView } from '../../components/common/MotiWrapper';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const OrdonnanceDetailScreen = ({ route, navigation }) => {
    const { ordonnance } = route.params;

    return (
        <ScreenWrapper>
            <MotiView
                from={{ opacity: 0, translateY: -20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'spring' }}
            >
                <Card style={styles.headerCard}>
                    <Text style={styles.title}>Ordonnance du {new Date(ordonnance.date).toLocaleDateString()}</Text>
                    <Text style={styles.doctor}>Dr. {ordonnance.medecin}</Text>
                </Card>
            </MotiView>

            <Text style={styles.sectionTitle}>Médicaments prescrits</Text>
            <ScrollView style={styles.list} contentContainerStyle={{ paddingBottom: 20 }}>
                {ordonnance.medicaments.map((med, index) => (
                    <MotiView
                        key={index}
                        from={{ opacity: 0, translateX: -20 }}
                        animate={{ opacity: 1, translateX: 0 }}
                        transition={{ delay: index * 100 + 300, type: 'spring' }}
                    >
                        <Card style={styles.medCard}>
                            <View style={styles.medHeader}>
                                <Text style={styles.medName}>{med.nom}</Text>
                                <View style={styles.dosageBadge}>
                                    <Text style={styles.dosageText}>{med.dosage}</Text>
                                </View>
                            </View>
                            <Text style={styles.medDetails}>
                                Forme : {med.forme}
                            </Text>
                            <View style={styles.instructionContainer}>
                                <Text style={styles.instructionIcon}>🕒</Text>
                                <Text style={styles.medInstruction}>
                                    {med.quantiteParJour} fois/jour pendant {med.duree} jours
                                </Text>
                            </View>
                        </Card>
                    </MotiView>
                ))}
            </ScrollView>

            <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ delay: 600, type: 'spring' }}
                style={styles.footer}
            >
                <Button
                    title="Commander cette ordonnance"
                    onPress={() => navigation.navigate('CommandeCreate', { ordonnance })}
                    style={styles.orderButton}
                />
            </MotiView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    headerCard: {
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#4A90E2',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 4,
    },
    doctor: {
        fontSize: 18,
        color: '#b8b8d1',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#fff',
        marginTop: 10,
    },
    list: {
        flex: 1,
    },
    medCard: {
        marginBottom: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    medHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    medName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#4CAF50',
    },
    dosageBadge: {
        backgroundColor: 'rgba(74, 144, 226, 0.2)',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'rgba(74, 144, 226, 0.4)',
    },
    dosageText: {
        color: '#4A90E2',
        fontSize: 12,
        fontWeight: 'bold',
    },
    medDetails: {
        color: '#e0e0e0',
        marginBottom: 8,
        fontSize: 14,
    },
    instructionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        padding: 8,
        borderRadius: 8,
    },
    instructionIcon: {
        marginRight: 8,
        fontSize: 14,
    },
    medInstruction: {
        fontStyle: 'italic',
        color: '#b8b8d1',
        fontSize: 14,
    },
    footer: {
        marginTop: 10,
        marginBottom: 10,
    },
    orderButton: {
        shadowColor: '#4CAF50',
        shadowOpacity: 0.4,
        shadowRadius: 10,
    },
});

export default OrdonnanceDetailScreen;
