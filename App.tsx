import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Competencia {
  id: number;
  titulo: string;
  descricao: string;
}

const competencias: Competencia[] = [
  {
    id: 1,
    titulo: 'React Native',
    descricao:
      'Desenvolvimento de aplicações mobile nativas utilizando JavaScript e React, com acesso aos componentes nativos.',
  },
  {
    id: 2,
    titulo: 'JavaScript/TypeScript',
    descricao:
      'Domínio de JavaScript moderno e TypeScript para desenvolvimento de aplicações robustas e type-safe.',
  },
  {
    id: 3,
    titulo: 'Estilização com StyleSheet',
    descricao:
      'Criação de layouts responsivos e esteticamente agradáveis utilizando StyleSheet do React Native.',
  },
  {
    id: 4,
    titulo: 'Componentes Funcionais',
    descricao:
      'Desenvolvimento de componentes reutilizáveis e escaláveis usando hooks e boas práticas React.',
  },
  {
    id: 5,
    titulo: 'UI/UX Mobile',
    descricao:
      'Design de interfaces intuitivas e responsivas, seguindo as melhores práticas de usabilidade mobile.',
  },
  {
    id: 6,
    titulo: 'Gerenciamento de Estado',
    descricao:
      'Utilização de useState e outros hooks para gerenciar estado de forma eficiente em componentes.',
  },
  {
    id: 7,
    titulo: 'Integração com APIs',
    descricao:
      'Consumo de APIs REST, tratamento de requisições assíncronas e manipulação de dados dinâmicos.',
  },
];

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6366f1" />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={true}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Meu Portfólio</Text>
          <Text style={styles.headerSubtitle}>de Aprendizado Mobile</Text>
        </View>

        {/* Cards */}
        {competencias.map((competencia) => (
          <View key={competencia.id} style={styles.card}>
            <View style={styles.cardIndicator}>
              <Text style={styles.cardNumber}>{competencia.id}</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{competencia.titulo}</Text>
              <Text style={styles.cardDescription}>
                {competencia.descricao}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingVertical: 20,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: '#6f1094',
    marginBottom: 20,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#e0e7ff',
    fontWeight: '500',
  },
  card: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardIndicator: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#6f1094',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
  },
  footer: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#94a3b8',
    fontWeight: '500',
  },
});
