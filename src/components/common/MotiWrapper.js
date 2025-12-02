import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

export const MotiView = ({ 
    from = {}, 
    animate = {}, 
    transition = {},
    style,
    children,
    ...props 
}) => {
    const opacity = useRef(new Animated.Value(from.opacity ?? 1)).current;
    const scale = useRef(new Animated.Value(from.scale ?? 1)).current;
    const translateY = useRef(new Animated.Value(from.translateY ?? 0)).current;
    const translateX = useRef(new Animated.Value(from.translateX ?? 0)).current;
    const scaleX = useRef(new Animated.Value(from.scaleX ?? 1)).current;
    const scaleY = useRef(new Animated.Value(from.scaleY ?? 1)).current;
    
    const runningAnimations = useRef([]);

    useEffect(() => {
        runningAnimations.current.forEach(anim => anim.stop());
        runningAnimations.current = [];
        
        const duration = transition.duration || 300;
        const delay = transition.delay || 0;
        
        const animations = [];
        
        const createAnimation = (animValue, toValue) => {
            if (Array.isArray(toValue)) {
                return Animated.loop(
                    Animated.sequence(
                        toValue.map(val => 
                            Animated.timing(animValue, {
                                toValue: typeof val === 'number' ? val : parseFloat(val) || 0,
                                duration: duration / toValue.length,
                                useNativeDriver: false,
                            })
                        )
                    )
                );
            } else {
                return Animated.timing(animValue, {
                    toValue: typeof toValue === 'number' ? toValue : parseFloat(toValue) || 0,
                    duration,
                    delay,
                    useNativeDriver: false,
                });
            }
        };
        
        if (animate.opacity !== undefined) {
            animations.push(createAnimation(opacity, animate.opacity));
        }
        if (animate.scale !== undefined) {
            animations.push(createAnimation(scale, animate.scale));
        }
        if (animate.translateY !== undefined) {
            animations.push(createAnimation(translateY, animate.translateY));
        }
        if (animate.translateX !== undefined) {
            animations.push(createAnimation(translateX, animate.translateX));
        }
        if (animate.scaleX !== undefined) {
            animations.push(createAnimation(scaleX, animate.scaleX));
        }
        if (animate.scaleY !== undefined) {
            animations.push(createAnimation(scaleY, animate.scaleY));
        }
        
        if (animations.length > 0) {
            runningAnimations.current = animations;
            animations.forEach(anim => anim.start());
        }
        
        return () => {
            runningAnimations.current.forEach(anim => anim.stop());
        };
    }, [JSON.stringify(animate), JSON.stringify(transition)]);

    const animatedStyle = {
        opacity,
        transform: [
            { scale },
            { scaleX },
            { scaleY },
            { translateY },
            { translateX },
        ],
    };

    return (
        <Animated.View style={[style, animatedStyle]} {...props}>
            {children}
        </Animated.View>
    );
};

export const MotiText = ({ 
    from = {}, 
    animate = {}, 
    transition = {},
    style,
    children,
    ...props 
}) => {
    const opacity = useRef(new Animated.Value(from.opacity ?? 1)).current;
    const translateY = useRef(new Animated.Value(from.translateY ?? 0)).current;
    const scale = useRef(new Animated.Value(from.scale ?? 1)).current;

    useEffect(() => {
        const animations = [];
        const duration = transition.duration || 300;
        const delay = transition.delay || 0;

        if (animate.opacity !== undefined) {
            animations.push(
                Animated.timing(opacity, {
                    toValue: animate.opacity,
                    duration,
                    delay,
                    useNativeDriver: false,
                })
            );
        }

        if (animate.translateY !== undefined) {
            animations.push(
                Animated.timing(translateY, {
                    toValue: animate.translateY,
                    duration,
                    delay,
                    useNativeDriver: false,
                })
            );
        }

        if (animate.scale !== undefined) {
            animations.push(
                Animated.timing(scale, {
                    toValue: animate.scale,
                    duration,
                    delay,
                    useNativeDriver: false,
                })
            );
        }

        if (animations.length > 0) {
            Animated.parallel(animations).start();
        }
    }, []);

    return (
        <Animated.Text 
            style={[
                style, 
                { 
                    opacity,
                    transform: [{ translateY }, { scale }]
                }
            ]} 
            {...props}
        >
            {children}
        </Animated.Text>
    );
};

export default { MotiView, MotiText };
