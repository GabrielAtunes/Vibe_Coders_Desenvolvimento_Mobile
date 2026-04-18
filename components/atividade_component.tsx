import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface CardProps {
    titulo: string;
    descricao: string;
    iconName: any;
}

export default function CardHabilidade({ titulo, descricao, iconName }: CardProps) {
return (
    <LinearGradient
    colors={['#1E1E2E', '#161625']}
    style={styles.card}
    >
        <View style={styles.mainContent}>
        {/* Container do Ícone - Tamanho fixo porém contido */}
        <View style={styles.iconFrame}>
            <LinearGradient colors={['#7C3AED', '#4C1D95']} style={styles.iconGradient}>
                <Ionicons name={iconName} size={24} color="#FFF" />
                </LinearGradient>
        </View>
        
        {/* Text Container - O flex: 1 aqui é o que garante a responsividade */}
        <View style={styles.textContainer}>
            <Text style={styles.cardTitle} numberOfLines={1}>{titulo}</Text>
            <Text style={styles.cardDescription} numberOfLines={3}>
                {descricao}
            </Text>
        </View>

        <Ionicons name="chevron-forward" size={16} color="#4B5563" style={styles.arrow} />
    </View>
    </LinearGradient>
);
}

const styles = StyleSheet.create({
card: {
    borderRadius: 18,
    marginBottom: 12,
    width: '100%', // Ocupa o que o pai permitir
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    },
mainContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16, // Padding relativo ao conteúdo
},
iconFrame: {
    width: 48,
    height: 48,
    borderRadius: 12,
    marginRight: 12,
},
iconGradient: {
    flex: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
},
textContainer: {
    flex: 1,
    paddingRight: 8,
},
cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 2,
},
cardDescription: {
    fontSize: 13,
    color: '#9CA3AF',
    lineHeight: 18,
},
arrow: {
    marginLeft: 'auto',
} 
});