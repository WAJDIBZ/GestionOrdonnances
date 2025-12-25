import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView, MotiText } from '../components/common/MotiWrapper';
import { COLORS, SHADOWS, BORDER_RADIUS, GRADIENTS, FONT_SIZE } from '../theme/colors';
import Button from '../components/common/Button';

const { width, height } = Dimensions.get('window');

const LandingScreen = ({ navigation }) => {

    return (
        <LinearGradient
            colors={GRADIENTS.background}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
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
                        <LinearGradient
                            colors={['rgba(102, 126, 234, 0.2)', 'rgba(118, 75, 162, 0.1)']}
                            style={styles.imageGlow}
                        >
                            <Image
                                source={require('../../assets/medical_hero.png')}
                                style={styles.heroImage}
                                resizeMode="contain"
                            />
                        </LinearGradient>
                    </MotiView>

                    <MotiView
                        from={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', delay: 500 }}
                        style={styles.badgeContainer}
                    >
                        <LinearGradient
                            colors={GRADIENTS.gold}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.premiumBadge}
                        >
                            <Text style={styles.premiumBadgeText}>✨ PREMIUM</Text>
                        </LinearGradient>
                    </MotiView>

                    <MotiText
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', delay: 600, duration: 600 }}
                        style={styles.title}
                    >
                        Votre Santé,{'\n'}
                        <Text style={styles.titleAccent}>Simplifiée</Text>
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
                            variant="gold"
                            size="large"
                            icon="→"
                            iconPosition="right"
                            glow
                        />
                    </MotiView>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, translateY: 30 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', delay: 1500, duration: 600 }}
                    style={styles.featuresSection}
                >
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionLabel}>FONCTIONNALITÉS</Text>
                        <Text style={styles.sectionTitle}>Pourquoi MediPlan ?</Text>
                    </View>

                    <View style={styles.featuresGrid}>
                        <FeatureCard
                            icon="💊"
                            title="Suivi de vos ordonnances"
                            description="Accédez à toutes vos prescriptions en un seul endroit"
                            delay={1600}
                            gradient={GRADIENTS.primary}
                        />
                        <FeatureCard
                            icon="🏥"
                            title="Commande en pharmacie"
                            description="Commandez vos médicaments directement depuis l'app"
                            delay={1800}
                            gradient={GRADIENTS.secondary}
                        />
                        <FeatureCard
                            icon="🔒"
                            title="Sécurisé & Confidentiel"
                            description="Vos données médicales sont protégées et chiffrées"
                            delay={2000}
                            gradient={GRADIENTS.success}
                        />
                        <FeatureCard
                            icon="⚡"
                            title="Rapide & Efficace"
                            description="Gagnez du temps avec notre interface intuitive"
                            delay={2200}
                            gradient={GRADIENTS.gold}
                        />
                    </View>
                </MotiView>

                <MotiView
                    from={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ type: 'timing', delay: 2400, duration: 600 }}
                    style={styles.howItWorksSection}
                >
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionLabel}>PROCESSUS</Text>
                        <Text style={styles.sectionTitle}>Comment ça marche ?</Text>
                    </View>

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

                <MotiView
                    from={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', delay: 3200 }}
                    style={styles.finalCTA}
                >
                    <LinearGradient
                        colors={['rgba(102, 126, 234, 0.15)', 'rgba(118, 75, 162, 0.1)']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.finalCTACard}
                    >
                        <Text style={styles.finalCTAEmoji}>🚀</Text>
                        <Text style={styles.finalCTATitle}>Prêt à commencer ?</Text>
                        <Text style={styles.finalCTASubtitle}>Rejoignez des milliers d'utilisateurs satisfaits</Text>
                        <Button
                            title="Créer mon compte"
                            onPress={() => navigation.navigate('Login')}
                            variant="success"
                            size="large"
                            glow
                        />
                    </LinearGradient>
                </MotiView>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>MediPlan © 2025</Text>
                    <Text style={styles.footerSubtext}>Votre santé, notre priorité</Text>
                </View>
            </ScrollView>
        </LinearGradient>
    );
};

const FeatureCard = ({ icon, title, description, delay, gradient }) => (
    <MotiView
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: 'spring', delay }}
        style={styles.featureCard}
    >
        <LinearGradient
            colors={gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.featureIconWrapper}
        >
            <Text style={styles.featureIcon}>{icon}</Text>
        </LinearGradient>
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
        <View style={styles.stepNumberContainer}>
            <LinearGradient
                colors={GRADIENTS.primary}
                style={styles.stepNumber}
            >
                <Text style={styles.stepNumberText}>{number}</Text>
            </LinearGradient>
            {!isLast && <View style={styles.stepLine} />}
        </View>
        <View style={styles.stepContent}>
            {image && (
                <View style={styles.stepImageContainer}>
                    <Image
                        source={image}
                        style={styles.stepImage}
                        resizeMode="contain"
                    />
                </View>
            )}
            {!image && isLast && (
                <LinearGradient
                    colors={GRADIENTS.success}
                    style={styles.stepImagePlaceholder}
                >
                    <Text style={styles.stepPlaceholderIcon}>✓</Text>
                </LinearGradient>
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
    heroSection: {
        minHeight: height * 0.9,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
        paddingTop: 60,
    },
    imageContainer: {
        width: width * 0.75,
        height: width * 0.75,
        maxWidth: 350,
        maxHeight: 350,
        marginBottom: 24,
    },
    imageGlow: {
        width: '100%',
        height: '100%',
        borderRadius: 200,
        alignItems: 'center',
        justifyContent: 'center',
        ...SHADOWS.large,
    },
    heroImage: {
        width: '85%',
        height: '85%',
    },
    badgeContainer: {
        marginBottom: 20,
    },
    premiumBadge: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: BORDER_RADIUS.full,
    },
    premiumBadgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '800',
        letterSpacing: 2,
    },
    title: {
        fontSize: 44,
        fontWeight: '800',
        color: COLORS.text.primary,
        textAlign: 'center',
        marginBottom: 16,
        lineHeight: 52,
        letterSpacing: -1,
    },
    titleAccent: {
        color: COLORS.primary.main,
    },
    subtitle: {
        fontSize: 17,
        color: COLORS.text.secondary,
        textAlign: 'center',
        marginBottom: 36,
        maxWidth: 500,
        lineHeight: 26,
        paddingHorizontal: 16,
    },
    buttonContainer: {
        width: '100%',
        maxWidth: 300,
    },
    featuresSection: {
        paddingHorizontal: 20,
        paddingVertical: 60,
    },
    sectionHeader: {
        alignItems: 'center',
        marginBottom: 40,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.primary.main,
        letterSpacing: 2,
        marginBottom: 8,
    },
    sectionTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: COLORS.text.primary,
        textAlign: 'center',
        letterSpacing: -0.5,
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
        backgroundColor: COLORS.background.glass,
        borderRadius: BORDER_RADIUS.xl,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
        minHeight: 200,
    },
    featureIconWrapper: {
        width: 56,
        height: 56,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    featureIcon: {
        fontSize: 28,
    },
    featureTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text.primary,
        marginBottom: 8,
    },
    featureDescription: {
        fontSize: 13,
        color: COLORS.text.secondary,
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
        marginBottom: 24,
        alignItems: 'flex-start',
    },
    stepNumberContainer: {
        alignItems: 'center',
        marginRight: 20,
    },
    stepNumber: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        ...SHADOWS.medium,
    },
    stepLine: {
        width: 2,
        flex: 1,
        minHeight: 120,
        backgroundColor: COLORS.background.glassBorder,
        marginTop: 8,
    },
    stepNumberText: {
        fontSize: 20,
        fontWeight: '800',
        color: '#fff',
    },
    stepContent: {
        flex: 1,
        paddingTop: 4,
    },
    stepImageContainer: {
        width: '100%',
        height: 140,
        marginBottom: 16,
        borderRadius: BORDER_RADIUS.lg,
        backgroundColor: COLORS.background.glass,
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
        overflow: 'hidden',
    },
    stepImage: {
        width: '100%',
        height: '100%',
    },
    stepImagePlaceholder: {
        width: '100%',
        height: 140,
        marginBottom: 16,
        borderRadius: BORDER_RADIUS.lg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepPlaceholderIcon: {
        fontSize: 48,
        color: '#fff',
    },
    stepTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.text.primary,
        marginBottom: 8,
    },
    stepDescription: {
        fontSize: 15,
        color: COLORS.text.secondary,
        lineHeight: 22,
    },
    finalCTA: {
        paddingHorizontal: 20,
        paddingVertical: 40,
    },
    finalCTACard: {
        padding: 40,
        borderRadius: BORDER_RADIUS.xxl,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.background.glassBorder,
    },
    finalCTAEmoji: {
        fontSize: 48,
        marginBottom: 16,
    },
    finalCTATitle: {
        fontSize: 32,
        fontWeight: '800',
        color: COLORS.text.primary,
        textAlign: 'center',
        marginBottom: 12,
        letterSpacing: -0.5,
    },
    finalCTASubtitle: {
        fontSize: 16,
        color: COLORS.text.secondary,
        textAlign: 'center',
        marginBottom: 28,
    },
    footer: {
        paddingVertical: 40,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.text.muted,
        marginBottom: 4,
    },
    footerSubtext: {
        fontSize: 12,
        color: COLORS.text.muted,
    },
});

export default LandingScreen;
