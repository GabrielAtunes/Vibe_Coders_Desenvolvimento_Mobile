import React, { useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

// ✅ Tipagem correta
type Competencia = {
  id: number;
  titulo: string;
  descricao: string;
  experiencia: string;
};

export default function RootLayout() {

  // ✅ Aqui resolve TODOS os erros
  const [selecionado, setSelecionado] = useState<Competencia | null>(null);

  const competencias: Competencia[] = [
    {
      id: 1,
      titulo: "React Native",
      descricao: "Desenvolvimento de aplicativos mobile multiplataforma.",
      experiencia: "Criação de apps com navegação, componentes reutilizáveis e integração com APIs."
    },
    {
      id: 2,
      titulo: "JavaScript",
      descricao: "Linguagem base para desenvolvimento web e mobile.",
      experiencia: "Experiência com lógica, manipulação de arrays e estruturação de projetos."
    },
    {
      id: 3,
      titulo: "UI/UX",
      descricao: "Design de interfaces modernas e intuitivas.",
      experiencia: "Aplicação de princípios de usabilidade e experiência do usuário."
    },
    {
      id: 4,
      titulo: "Git",
      descricao: "Controle de versão de código.",
      experiencia: "Uso de versionamento, commits organizados e colaboração."
    },
    {
      id: 5,
      titulo: "APIs",
      descricao: "Integração com serviços externos.",
      experiencia: "Consumo de APIs REST e exibição dinâmica de dados."
    },
    {
      id: 6,
      titulo: "Banco de Dados",
      descricao: "Gerenciamento de dados.",
      experiencia: "Estruturação e manipulação de dados."
    }
  ];

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.tituloPrincipal}>
        Francisco M. K. C.
      </Text>

      <Text style={styles.subtitulo}>
        Meu Portfólio de Aprendizado Mobile
      </Text>

      {competencias.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.card}
          onPress={() => setSelecionado(item)}
          activeOpacity={0.85}
        >
          <Text style={styles.titulo}>{item.titulo}</Text>

          <View style={styles.conteudo}>
            <Text style={styles.descricao}>{item.descricao}</Text>
            <Text style={styles.experiencia}>{item.experiencia}</Text>
          </View>
        </TouchableOpacity>
      ))}

      {/* MODAL */}
      <Modal
        visible={selecionado !== null}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>

            <Text style={styles.modalTitulo}>
              {selecionado?.titulo}
            </Text>

            <Text style={styles.modalDescricao}>
              {selecionado?.descricao}
            </Text>

            <Text style={styles.modalExperiencia}>
              {selecionado?.experiencia}
            </Text>

            <TouchableOpacity
              style={styles.botaoFechar}
              onPress={() => setSelecionado(null)}
            >
              <Text style={styles.textoBotao}>Fechar</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#121212",
    padding: 20,
    paddingBottom: 40,
  },

  tituloPrincipal: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
  },

  subtitulo: {
    fontSize: 15,
    color: "#888",
    textAlign: "center",
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#1e1e1e",
    padding: 18,
    borderRadius: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#2a2a2a",
  },

  titulo: {
    fontSize: 18,
    color: "#00bcd4",
    fontWeight: "600",
  },

  conteudo: {
    marginTop: 10,
  },

  descricao: {
    fontSize: 14,
    color: "#ccc",
  },

  experiencia: {
    fontSize: 13,
    color: "#aaa",
    marginTop: 8,
    fontStyle: "italic",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: "85%",
    backgroundColor: "#1e1e1e",
    padding: 20,
    borderRadius: 16,
  },

  modalTitulo: {
    fontSize: 20,
    color: "#00bcd4",
    fontWeight: "bold",
    marginBottom: 10,
  },

  modalDescricao: {
    color: "#ccc",
    marginBottom: 10,
  },

  modalExperiencia: {
    color: "#aaa",
    fontStyle: "italic",
    marginBottom: 20,
  },

  botaoFechar: {
    backgroundColor: "#00bcd4",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  textoBotao: {
    color: "#000",
    fontWeight: "bold",
  },
});