import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface CardProps {
	titulo: string;
	descricao: string;
}

export default function CardHabilidade({ titulo, descricao }: CardProps) {
	return (
		<View style={styles.card}>
			<Text style={styles.cardTitle}>{titulo}</Text>
			<Text style={styles.cardDescription}>{descricao}</Text>
		</View>
);
}

const styles = StyleSheet.create({
card: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    // Sombra para Android e iOS
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
},
cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
    textTransform: 'uppercase', // Um toque de estilo
},
cardDescription: {
    fontSize: 14,
    color: '#4A4A4A',
    lineHeight: 20,
},
});