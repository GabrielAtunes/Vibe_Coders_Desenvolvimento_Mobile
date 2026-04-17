import React from 'react';
import { StyleSheet, SafeAreaView, FlatList } from 'react-native';
import CardHabilidade from '@/components/atividade_component';


export default function HomeScreen() {
const data = [
			{id: "1",
				titulo: "Habilidades Físicas",
				descricao: "As habilidades físicas são definidas como atividades que são possíveis de serem feitas graças aos atributos físicos do indivíduo."},
			{id: "2",
				titulo: "Habilidades Intelectuais",
				descricao: "As habilidades intelectuais são definidas como atividades que são possíveis de serem feitas graças aos atributos mentais do indivíduo."},
			{id: "3",
				titulo: "Habilidades Sociais",
				descricao: "As habilidades sociais são definidas por serem feitas graças aos atributos de carisma do indivíduo."},
			{id: "4",
				titulo: "Habilidades de Autocontrole",
				descricao: "As habilidades de autocontrole são definidas pela capacidade do indivíduo de gerenciar suas próprias emoções e reações sob pressão."},
			{id: "5",
				titulo: "Habilidades Técnicas",
				descricao: "As habilidades técnicas referem-se ao conhecimento específico e especializado necessário para executar tarefas ou usar ferramentas em uma profissão."},
			{id: "6",
				titulo: "Habilidades Adaptativas",
				descricao: "As habilidades adaptativas são definidas pela facilidade do indivíduo em se ajustar a novas situações, ambientes e desafios inesperados."},
		];
	return (
    <SafeAreaView style={styles.container}>
	<FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
		<CardHabilidade 
            titulo={item.titulo} 
            descricao={item.descricao} 
		/>
        )}
	/>
    </SafeAreaView>
);
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: '#EDE7F6', // Um roxo bem claro para sua identidade
},
list: {
    padding: 20,
},
});