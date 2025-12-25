import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from '../../components/common/MotiWrapper';
import { useMedicament } from '../../context/MedicamentContext';
import { validateMedicamentForm } from '../../services/validation.service';
import { COLORS, SHADOWS, BORDER_RADIUS, GRADIENTS } from '../../theme/colors';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import ScreenWrapper from '../../components/common/ScreenWrapper';

const MedicamentFormScreen = ({ route, navigation }) => {
    const { medicament } = route.params || {};
    const { addMedicament, updateMedicament, medicaments } = useMedicament();

    const [nom, setNom] = useState('');
    const [dosage, setDosage] = useState('');
    const [forme, setForme] = useState('');
    const [qteStock, setQteStock] = useState('');

    useEffect(() => {
        if (medicament) {
            setNom(medicament.nom);
            setDosage(medicament.dosage);
            setForme(medicament.forme);
            setQteStock(String(medicament.qteStock));
        }
    }, [medicament]);

    const handleSubmit = async () => {
        const validation = validateMedicamentForm({
            nom,
            dosage,
            forme,
            qteStock
        });

        if (!validation.valide) {
            Alert.alert('Erreur de validation', validation.errors.join('\n'));
            return;
        }

        const existingMed = medicaments.find(
            m => m.nom.toLowerCase() === nom.toLowerCase() && m.id !== medicament?.id
        );
        if (existingMed) {
            Alert.alert('Erreur', 'Un médicament avec ce nom existe déjà');
            return;
        }

        const data = {
            nom: nom.trim(),
            dosage: dosage.trim(),
            forme: forme.trim(),
            qteStock: parseInt(qteStock, 10)
        };

        try {
            if (medicament) {
                await updateMedicament(medicament.id, data);
            } else {
                await addMedicament(data);
            }
            navigation.goBack();
        } catch (e) {
            Alert.alert('Erreur', 'Impossible d\'enregistrer');
        }
    };

    return (
        <ScreenWrapper>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <MotiView
                    from={{ opacity: 0, translateY: -20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'spring' }}
                >
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Text style={styles.backIcon}>←</Text>
                        <Text style={styles.backText}>Retour</Text>
                    </TouchableOpacity>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 100, type: 'spring' }}
                >
                    <Card style={styles.headerCard} variant="gradient">
                        <View style={styles.headerTop}>
                            <View style={styles.headerIconWrapper}>
                                <Text style={styles.headerIcon}>{medicament ? '✏️' : '➕'}</Text>
                            </View>
                            <LinearGradient
                                colors={medicament ? GRADIENTS.warning : GRADIENTS.success}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.typeBadge}
                            >
                                <Text style={styles.typeBadgeText}>{medicament ? 'MODIFICATION' : 'NOUVEAU'}</Text>
                            </LinearGradient>
                        </View>
                        <Text style={styles.title}>{medicament ? 'Modifier' : 'Ajouter'} un médicament</Text>
                        <Text style={styles.subtitle}>
                            {medicament 
                                ? 'Mettez à jour les informations du médicament' 
                                : 'Remplissez les informations du nouveau médicament'}
                        </Text>
                    </Card>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ delay: 200, type: 'spring' }}
                >
                    <Card style={styles.formCard} variant="elevated">
                        <View style={styles.formSection}>
                            <Text style={styles.sectionLabel}>INFORMATIONS</Text>
                            <Input
                                label="Nom du médicament"
                                value={nom}
                                onChangeText={setNom}
                                placeholder="Ex: Doliprane"
                                icon="💊"
                            />
                            <Input
                                label="Dosage"
                                value={dosage}
                                onChangeText={setDosage}
                                placeholder="Ex: 1000mg"
                                icon="⚖️"
                            />
                            <Input
                                label="Forme"
                                value={forme}
                                onChangeText={setForme}
                                placeholder="Ex: Comprimé"
                                icon="💉"
                            />
                        </View>
                        
                        <View style={styles.divider} />
                        
                        <View style={styles.formSection}>
                            <Text style={styles.sectionLabel}>STOCK</Text>
                            <Input
                                label="Quantité en stock"
                                value={qteStock}
                                onChangeText={setQteStock}
                                placeholder="Ex: 50"
                                keyboardType="numeric"
                                icon="📦"
                            />
                        </View>
                    </Card>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ delay: 400, type: 'spring' }}
                    style={styles.footer}
                >
                    <Button
                        title={medicament ? "Mettre à jour" : "Ajouter le médicament"}
                        onPress={handleSubmit}
                        variant={medicament ? "warning" : "success"}
                        size="large"
                        icon={medicament ? "✓" : "➕"}
                        glow
                    />
                </MotiView>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    scrollContent: {
        paddingBottom: 40,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    backIcon: {
        fontSize: 24,
        color: COLORS.primary.main,
        marginRight: 8,
    },
    backText: {
        fontSize: 16,
        color: COLORS.primary.main,
        fontWeight: '600',
    },
    headerCard: {
        marginBottom: 24,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    headerIconWrapper: {
        width: 56,
        height: 56,
        borderRadius: 16,
        backgroundColor: COLORS.primary.soft,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerIcon: {
        fontSize: 28,
    },
    typeBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: BORDER_RADIUS.full,
    },
    typeBadgeText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1,
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        color: COLORS.text.primary,
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 15,
        color: COLORS.text.secondary,
    },
    formCard: {
        marginBottom: 24,
    },
    formSection: {
        marginBottom: 8,
    },
    sectionLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.text.muted,
        letterSpacing: 1.5,
        marginBottom: 16,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.background.glassBorder,
        marginVertical: 16,
    },
    footer: {
        marginTop: 10,
    },
});

export default MedicamentFormScreen;
