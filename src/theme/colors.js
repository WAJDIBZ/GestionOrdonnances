export const COLORS = {
    primary: {
        gradient: ['#667eea', '#764ba2'],
        main: '#667eea',
        light: '#8b9df7',
        dark: '#5a67d8',
        soft: 'rgba(102, 126, 234, 0.2)',
    },
    secondary: {
        gradient: ['#11998e', '#38ef7d'],
        main: '#11998e',
        light: '#38ef7d',
        dark: '#0d7d71',
    },
    accent: {
        gold: '#FFD700',
        goldGradient: ['#f7971e', '#ffd200'],
        purple: '#9f7aea',
        pink: '#ed64a6',
        cyan: '#00d4ff',
    },
    background: {
        gradient: ['#0f0c29', '#302b63', '#24243e'],
        gradientAlt: ['#1a1a2e', '#16213e', '#0f3460'],
        dark: '#0f0c29',
        card: 'rgba(255, 255, 255, 0.08)',
        cardHover: 'rgba(255, 255, 255, 0.12)',
        glass: 'rgba(255, 255, 255, 0.1)',
        glassBorder: 'rgba(255, 255, 255, 0.18)',
    },
    text: {
        primary: '#FFFFFF',
        secondary: '#b8b8d1',
        muted: '#8888a0',
        accent: '#667eea',
    },
    status: {
        success: {
            main: '#10b981',
            gradient: ['#10b981', '#34d399'],
            bg: 'rgba(16, 185, 129, 0.15)',
            border: 'rgba(16, 185, 129, 0.4)',
        },
        warning: {
            main: '#f59e0b',
            gradient: ['#f59e0b', '#fbbf24'],
            bg: 'rgba(245, 158, 11, 0.15)',
            border: 'rgba(245, 158, 11, 0.4)',
        },
        error: {
            main: '#ef4444',
            gradient: ['#ef4444', '#f87171'],
            bg: 'rgba(239, 68, 68, 0.15)',
            border: 'rgba(239, 68, 68, 0.4)',
        },
        info: {
            main: '#3b82f6',
            gradient: ['#3b82f6', '#60a5fa'],
            bg: 'rgba(59, 130, 246, 0.15)',
            border: 'rgba(59, 130, 246, 0.4)',
        },
    },
    shadow: {
        primary: '#667eea',
        dark: '#000000',
    },
};

export const SHADOWS = {
    small: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 3,
    },
    medium: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
    },
    large: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 12,
    },
    glow: (color = '#667eea') => ({
        shadowColor: color,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 15,
    }),
};

export const GRADIENTS = {
    primary: ['#667eea', '#764ba2'],
    secondary: ['#11998e', '#38ef7d'],
    gold: ['#f7971e', '#ffd200'],
    purple: ['#9f7aea', '#ed64a6'],
    dark: ['#0f0c29', '#302b63', '#24243e'],
    background: ['#0f0c29', '#302b63', '#24243e'],
    card: ['rgba(255,255,255,0.12)', 'rgba(255,255,255,0.05)'],
    success: ['#10b981', '#34d399'],
    warning: ['#f59e0b', '#fbbf24'],
    danger: ['#ef4444', '#f87171'],
    info: ['#3b82f6', '#60a5fa'],
};

export const SPACING = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const BORDER_RADIUS = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
};

export const FONT_SIZE = {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 24,
    xxxl: 32,
    display: 40,
};
