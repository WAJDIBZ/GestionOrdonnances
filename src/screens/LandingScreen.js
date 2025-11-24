import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView, MotiText } from 'moti';
import Button from '../components/common/Button';

const { width, height } = Dimensions.get('window');

const LandingScreen = ({ navigation }) => {

    return (
    return (
        <LinearGradient
            colors={['#0f0c29', '#302b63', '#24243e']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                {/* Hero Section */}
                <MotiView
                    from={{ opacity: 0, translateY: 50 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 800 }}
                    style={styles.heroSection}
                >
                    <MotiView
                        from={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', delay: 300, damping: 15 }}
                        style={styles.imageContainer}
                    >
                        <Image
                            source={require('../../assets/medical_hero.png')}
                            style={styles.heroImage}
                            resizeMode="contain"
                        />
                    </MotiView>

                    <MotiText
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', delay: 600, duration: 600 }}
                        style={styles.title}
                    >
                        Votre Santé,{'\n'}Simplifiée
                    </MotiText>

                    <MotiText
                        from={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ type: 'timing', delay: 900, duration: 600 }}
                        style={styles.subtitle}
                    >
                        Gérez vos ordonnances médicales en toute simplicité avec notre plateforme moderne et sécurisée
                    </MotiText>

                    <MotiView
                        from={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', delay: 1200 }}
                        style={styles.buttonContainer}
                    >
                        <Button
                            title="Commencer Maintenant"
                            onPress={() => navigation.navigate('Login')}
                            style={styles.ctaButton}
                            textStyle={styles.ctaText}
                        />
                    </MotiView>
                </MotiView>

                {/* Features Section */}
                <MotiView
                    from={{ opacity: 0, translateY: 30 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', delay: 1500, duration: 600 }}
                    style={styles.featuresSection}
                >
                    <Text style={styles.sectionTitle}>Pourquoi MediPlan ?</Text>

                    <View style={styles.featuresGrid}>
                        <FeatureCard
                            icon="💊"
                            title="Suivi de vos ordonnances"
                            description="Accédez à toutes vos prescriptions en un seul endroit"
                            delay={1600}
                        />
                        <FeatureCard
                            icon="🏥"
                            title="Commande en pharmacie"
                            description="Commandez vos médicaments directement depuis l'app"
                            delay={1800}
                        />
                        <FeatureCard
                            icon="🔒"
                            title="Sécurisé & Confidentiel"
                            description="Vos données médicales sont protégées et chiffrées"
                            delay={2000}
                        />
                        <FeatureCard
                            icon="⚡"
                            title="Rapide & Efficace"
                            description="Gagnez du temps avec notre interface intuitive"
                            delay={2200}
                        />
                    </View>
                </MotiView>

                {/* How It Works */}
                <MotiView
                    from={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ type: 'timing', delay: 2400, duration: 600 }}
                    style={styles.howItWorksSection}
                >
                    <Text style={styles.sectionTitle}>Comment ça marche ?</Text>

                    <View style={styles.stepsContainer}>
                        <StepCard
                            number="1"
                            title="Consultez votre médecin"
                            description="Recevez votre ordonnance médicale"
                            image={require('../../assets/prescription.png')}
                            delay={2600}
                        />
                        <StepCard
                            number="2"
                            title="Choisissez votre pharmacie"
                            description="Sélectionnez la pharmacie la plus proche"
                            image={require('../../assets/pharmacy.png')}
                            delay={2800}
                        />
                        <StepCard
                            number="3"
                            title="Recevez vos médicaments"
                            description="Récupérez votre commande en pharmacie"
                            delay={3000}
                            isLast={true}
                        />
                    </View>
                </MotiView>

                {/* Final CTA */}
                <MotiView
                    from={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', delay: 3200 }}
                    style={styles.finalCTA}
                >
                    <Text style={styles.finalCTATitle}>Prêt à commencer ?</Text>
                    <Text style={styles.finalCTASubtitle}>Rejoignez des milliers d'utilisateurs satisfaits</Text>
                    <Button
                        title="Créer mon compte"
                        onPress={() => navigation.navigate('Login')}
                        style={styles.finalCTAButton}
                    />
                </MotiView>
            </ScrollView>
        </LinearGradient>
    );
    );
};

const FeatureCard = ({ icon, title, description, delay }) => (
    <MotiView
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: 'spring', delay }}
        style={styles.featureCard}
    >
        <Text style={styles.featureIcon}>{icon}</Text>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDescription}>{description}</Text>
    </MotiView>
);

const StepCard = ({ number, title, description, image, delay, isLast }) => (
    <MotiView
        from={{ opacity: 0, translateX: -30 }}
        animate={{ opacity: 1, translateX: 0 }}
        transition={{ type: 'spring', delay }}
        style={styles.stepCard}
    >
        <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>{number}</Text>
        </View>
        <View style={styles.stepContent}>
            {image && (
                <Image
                    source={image}
                    style={styles.stepImage}
                    resizeMode="contain"
                />
            )}
            {!image && !isLast && (
                <View style={styles.stepImagePlaceholder}>
                    <Text style={styles.stepPlaceholderIcon}>✓</Text>
                </View>
            )}
            <Text style={styles.stepTitle}>{title}</Text>
            <Text style={styles.stepDescription}>{description}</Text>
        </View>
    </MotiView>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },
    // background style removed as it is now container
    heroSection: {
        minHeight: height * 0.9,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingTop: 40,
    },
    imageContainer: {
        width: width * 0.8,
        height: width * 0.8,
        maxWidth: 400,
        maxHeight: 400,
        marginBottom: 30,
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    title: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 56,
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 4 },
        textShadowRadius: 10,
    },
    subtitle: {
        fontSize: 18,
        color: '#b8b8d1',
        textAlign: 'center',
        marginBottom: 40,
        maxWidth: 600,
        lineHeight: 28,
        paddingHorizontal: 20,
    },
    buttonContainer: {
        width: '100%',
        maxWidth: 320,
    },
    ctaButton: {
        backgroundColor: '#fff',
        paddingVertical: 18,
        shadowColor: '#fff',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 12,
    },
    ctaText: {
        color: '#302b63',
        fontSize: 18,
        fontWeight: 'bold',
    },
    featuresSection: {
        paddingHorizontal: 20,
        paddingVertical: 60,
    },
    sectionTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 40,
    },
    featuresGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        maxWidth: 800,
        alignSelf: 'center',
        width: '100%',
    },
    featureCard: {
        width: '48%',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 20,
        padding: 24,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        minHeight: 180,
    },
    featureIcon: {
        fontSize: 48,
        marginBottom: 16,
    },
    featureTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 8,
    },
    featureDescription: {
        fontSize: 14,
        color: '#b8b8d1',
        lineHeight: 20,
    },
    howItWorksSection: {
        paddingHorizontal: 20,
        paddingVertical: 60,
    },
    stepsContainer: {
        maxWidth: 600,
        alignSelf: 'center',
        width: '100%',
    },
    stepCard: {
        flexDirection: 'row',
        marginBottom: 40,
        alignItems: 'flex-start',
    },
    stepNumber: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(76, 102, 159, 0.3)',
        borderWidth: 2,
        borderColor: '#4c669f',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 20,
    },
    stepNumberText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    stepContent: {
        flex: 1,
    },
    stepImage: {
        width: '100%',
        height: 150,
        marginBottom: 16,
        borderRadius: 12,
    },
    stepImagePlaceholder: {
        width: '100%',
        height: 150,
        marginBottom: 16,
        borderRadius: 12,
        backgroundColor: 'rgba(76, 175, 80, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepPlaceholderIcon: {
        fontSize: 60,
        color: '#4CAF50',
    },
    stepTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 8,
    },
    stepDescription: {
        fontSize: 16,
        color: '#b8b8d1',
        lineHeight: 24,
    },
    finalCTA: {
        paddingHorizontal: 20,
        paddingVertical: 80,
        alignItems: 'center',
    },
    finalCTATitle: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 16,
    },
    finalCTASubtitle: {
        fontSize: 18,
        color: '#b8b8d1',
        textAlign: 'center',
        marginBottom: 32,
    },
    finalCTAButton: {
        width: 280,
        backgroundColor: '#4CAF50',
        paddingVertical: 18,
    },
});

export default LandingScreen;
