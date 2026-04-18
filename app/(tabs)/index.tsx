import React from 'react';
import { StyleSheet, SafeAreaView, FlatList, View, Text, StatusBar, Platform } from 'react-native';
import CardHabilidade from '@/components/atividade_component';

export default function HomeScreen() {
const data = [
{ 
    id: "1", 
    titulo: "Habilidades Físicas", 
    iconName: "fitness", 
    descricao: "Atributos corporais, força e coordenação motora fina para execução de tarefas." 
},
{ 
    id: "2", 
    titulo: "Habilidades Intelectuais", 
    iconName: "bulb", 
    descricao: "Capacidade cognitiva, raciocínio lógico e resolução de problemas complexos." 
},
{ 
    id: "3", 
    titulo: "Habilidades Sociais", 
    iconName: "people", 
    descricao: "Interação, empatia, carisma e comunicação interpessoal eficiente." 
},
{ 
    id: "4", 
    titulo: "Habilidades de Autocontrole", 
    iconName: "shield-checkmark", 
    descricao: "Gestão emocional, resiliência e manutenção do foco sob pressão." 
},
{ 
    id: "5", 
    titulo: "Habilidades Técnicas", 
    iconName: "code-slash", 
    descricao: "Conhecimento especializado e domínio de ferramentas específicas da profissão." 
},
{ 
    id: "6", 
    titulo: "Habilidades Adaptativas", 
    iconName: "sync", 
    descricao: "Ajuste rápido a novos ambientes, tecnologias e desafios inesperados." 
},
];

return (
    <SafeAreaView style={styles.container}>
	<StatusBar barStyle="light-content" />
	
	<View style={styles.header}>
        <Text style={styles.title}>Minhas</Text>
        <Text style={styles.titleBold}>Competencias</Text>
	</View>

	<FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
		<CardHabilidade 
            titulo={item.titulo} 
            descricao={item.descricao} 
            iconName={item.iconName}
		/>
        )}
	/>
    </SafeAreaView>
);
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
},
header: {
    flexDirection: 'row',
    paddingHorizontal: '6%',
    marginTop: 20,
    marginBottom: 10,
    alignItems: 'baseline',
},
title: {
    fontSize: 40,
    fontWeight: '300',
    color: '#950fef',
    marginRight: 6,
},
titleBold: {
    fontSize: 28,
    fontWeight: '900',
    color: '#5c3bb0a8',
},
listContent: {
    paddingHorizontal: '6%',
    paddingBottom: 30,
},
});