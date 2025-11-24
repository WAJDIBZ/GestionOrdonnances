import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Animated } from 'react-native';

const Input = ({ label, value, onChangeText, placeholder, secureTextEntry, multiline, keyboardType, style, inputStyle, labelStyle, placeholderTextColor = "#999" }) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View style={[styles.container, style]}>
            {label && <Text style={[styles.label, isFocused && styles.labelFocused, labelStyle]}>{label}</Text>}
            <TextInput
                style={[
                    styles.input,
                    multiline && styles.multiline,
                    isFocused && styles.inputFocused,
                    inputStyle
                ]}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={placeholderTextColor}
                secureTextEntry={secureTextEntry}
                multiline={multiline}
                keyboardType={keyboardType}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        marginBottom: 8,
        fontSize: 14,
        fontWeight: '600',
        color: '#555',
        marginLeft: 4,
    },
    labelFocused: {
        color: '#3b5998',
    },
    input: {
        backgroundColor: '#fff',
        borderRadius: 15,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        color: '#333',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.05,
        shadowRadius: 3.84,
        elevation: 2,
    },
    inputFocused: {
        borderColor: '#3b5998',
        borderWidth: 2,
    },
    multiline: {
        height: 100,
        textAlignVertical: 'top',
    },
});

export default Input;
