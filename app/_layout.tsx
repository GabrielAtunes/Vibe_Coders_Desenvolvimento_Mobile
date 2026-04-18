import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  useColorScheme,
  Modal,
  Pressable,
  Platform,
  StatusBar,
  LayoutAnimation,
  UIManager,
  Linking,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

// Habilita animações de layout fluidas no Android
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// --- DADOS PERSONALIZADOS E TIPAGEM ---
export interface Competencia {
  id: string;
  titulo: string;
  resumo: string;
  descricao: string;
  icone: keyof typeof MaterialCommunityIcons.glyphMap;
}

export const minhasCompetencias: Competencia[] = [
  {
    id: "1",
    titulo: "Análise de Dados",
    resumo: "Atuação estratégica com dados na Via Dupla.",
    descricao:
      "Atuo como Analista de Dados, desenvolvendo soluções voltadas à extração, análise e interpretação para fornecer suporte direto à tomada de decisão de negócios.",
    icone: "chart-line",
  },
  {
    id: "2",
    titulo: "Logística & Operações",
    resumo: "Gestão de estoque, manutenção e fluxos.",
    descricao:
      "Formação e vivência na área logística, proporcionando uma visão estratégica e operacional. Domínio em processos de gestão de estoque, controle de manutenção e acompanhamento de fluxos produtivos.",
    icone: "truck-fast-outline",
  },
  {
    id: "3",
    titulo: "Desenvolvimento Full-Stack",
    resumo: "Soluções com Python e TypeScript e ecossistema React.",
    descricao:
      "Experiência prática atuando no backend com Python e no frontend com React e React Native. Foco na criação de aplicações funcionais, responsivas e voltadas à experiência do usuário.",
    icone: "react",
  },
  {
    id: "4",
    titulo: "UI/UX & Interfaces Dinâmicas",
    resumo: "Sistemas Kanban, modais e clareza visual.",
    descricao:
      "Construção de interfaces modernas com foco em usabilidade. Aplicação de feedbacks visuais, modais dinâmicos, estruturação de layouts em formato Kanban e melhoria contínua da fluidez.",
    icone: "view-dashboard-variant-outline",
  },
  {
    id: "5",
    titulo: "Backend & APIs",
    resumo: "Construção de APIs e integração de sistemas.",
    descricao:
      "Modelagem de arquiteturas escaláveis, desenvolvimento de APIs RESTful para comunicação entre sistemas e integração de bancos de dados relacionais e não relacionais de forma segura.",
    icone: "server-network",
  },
  {
    id: "6",
    titulo: "Git & Boas Práticas", // UX: Título reduzido para evitar quebra de linha indesejada
    resumo: "Código escalável e trabalho em equipe.",
    descricao:
      "Aplicação rigorosa de boas práticas de organização de código e componentização. Versionamento eficiente com Git e gestão de branches, simulando e preparando para um ambiente real de equipe.",
    icone: "source-branch",
  },
  {
    id: "7",
    titulo: "Experiência na Indústria",
    resumo: "Sistemas para Valmet, Brose e Tecnotooling.",
    descricao:
      "Desenvolvimento de um sistema PCP para a Valmet, criação de uma solução de análise de peças danificadas para a Brose, e estruturação de um sistema de controle de almoxarifado com módulo de visão computacional em YOLO para a Tecnotooling.",
    icone: "factory",
  },
];

// --- COMPONENTE PRINCIPAL ---
export default function Home() {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === "dark");

  // Estados para gerenciar os diferentes modais e visualizações
  const [modalFotoVisivel, setModalFotoVisivel] = useState(false);
  const [modalContatosVisivel, setModalContatosVisivel] = useState(false);
  const [competenciaSelecionada, setCompetenciaSelecionada] =
    useState<Competencia | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Paleta minimalista e moderna
  const theme = isDarkMode
    ? {
        bg: "#0F172A",
        cardBg: "#1E293B",
        text: "#F8FAFC",
        subText: "#94A3B8",
        border: "#334155",
        icon: "#38BDF8",
        overlay: "rgba(0, 0, 0, 0.8)",
        contactBg: "#1E293B",
      }
    : {
        bg: "#F8FAFC",
        cardBg: "#FFFFFF",
        text: "#0F172A",
        subText: "#64748B",
        border: "#E2E8F0",
        icon: "#0EA5E9",
        overlay: "rgba(15, 23, 42, 0.6)",
        contactBg: "#FFFFFF",
      };

  // Funções de Interação
  const toggleExpand = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId((prevId) => (prevId === id ? null : id));
  };

  const abrirDetalhes = (competencia: Competencia) => {
    setCompetenciaSelecionada(competencia);
  };

  const fecharDetalhes = () => {
    setCompetenciaSelecionada(null);
  };

  const abrirLink = (url: string) => {
    Linking.openURL(url);
    setModalContatosVisivel(false);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.bg }]}>
      <View style={[styles.container, { backgroundColor: theme.bg }]}>
        {/* HEADER */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <View style={styles.profileInfo}>
            <TouchableOpacity
              onPress={() => setModalFotoVisivel(true)}
              activeOpacity={0.8}
            >
              <Image
                source={require("../assets/images/eu.png")}
                style={styles.profileImage}
              />
            </TouchableOpacity>

            <View style={styles.nameHeaderContainer}>
              {/* UX: Nome com destaque e indicação visual de clique para contatos */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setModalContatosVisivel(true)}
                style={styles.nameTouchArea}
              >
                <Text style={[styles.name, { color: theme.icon }]}>
                  Gabriel Antunes
                </Text>
                <MaterialCommunityIcons
                  name="chevron-down"
                  size={20}
                  color={theme.icon}
                  style={styles.nameChevron}
                />
              </TouchableOpacity>
              <Text style={[styles.subtitle, { color: theme.subText }]}>
                Engenheiro de Software & Dados
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => setIsDarkMode(!isDarkMode)}
            style={styles.themeBtn}
          >
            <MaterialCommunityIcons
              name={isDarkMode ? "weather-night" : "weather-sunny"}
              size={24}
              color={theme.text}
            />
          </TouchableOpacity>
        </View>

        {/* LISTA DE CARDS */}
        <FlatList
          data={minhasCompetencias}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const isExpanded = expandedId === item.id;

            return (
              <View
                style={[
                  styles.card,
                  { backgroundColor: theme.cardBg, borderColor: theme.border },
                ]}
              >
                <View style={styles.cardHeaderRow}>
                  {/* Clique no corpo do card abre o Modal com detalhes completos */}
                  <TouchableOpacity
                    style={styles.cardMainTouchArea}
                    onPress={() => abrirDetalhes(item)}
                    activeOpacity={0.7}
                  >
                    <View
                      style={[
                        styles.iconBg,
                        { backgroundColor: `${theme.icon}15` },
                      ]}
                    >
                      <MaterialCommunityIcons
                        name={item.icone}
                        size={22}
                        color={theme.icon}
                      />
                    </View>
                    <View style={styles.cardTextContainer}>
                      <Text style={[styles.cardTitle, { color: theme.text }]}>
                        {item.titulo}
                      </Text>
                      {/* UX: O numberOfLines é removido dinamicamente se o card for expandido */}
                      <Text
                        style={[styles.cardResumo, { color: theme.subText }]}
                        numberOfLines={isExpanded ? undefined : 1}
                      >
                        {item.resumo}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  {/* Clique na seta expande para baixo mantendo o texto contínuo */}
                  <TouchableOpacity
                    style={styles.chevronBtn}
                    onPress={() => toggleExpand(item.id)}
                    activeOpacity={0.6}
                    hitSlop={{ top: 15, bottom: 15, left: 10, right: 10 }}
                  >
                    <MaterialCommunityIcons
                      name={isExpanded ? "chevron-up" : "chevron-down"}
                      size={24}
                      color={theme.subText}
                    />
                  </TouchableOpacity>
                </View>

                {/* Conteúdo Expandido (Accordion) - Continuidade natural da leitura */}
                {isExpanded && (
                  <View style={styles.expandedContent}>
                    <Text
                      style={[
                        styles.accordionDescription,
                        { color: theme.subText },
                      ]}
                    >
                      {item.descricao}
                    </Text>
                  </View>
                )}
              </View>
            );
          }}
        />

        {/* --- MODAIS --- */}

        {/* 1. Modal da Foto de Perfil */}
        <Modal
          visible={modalFotoVisivel}
          transparent={true}
          animationType="fade"
        >
          <Pressable
            style={[styles.modalOverlay, { backgroundColor: theme.overlay }]}
            onPress={() => setModalFotoVisivel(false)}
          >
            <Image
              source={require("../assets/images/eu.png")}
              style={styles.expandedImage}
            />
          </Pressable>
        </Modal>

        {/* 2. Modal de Detalhes da Competência */}
        <Modal
          visible={!!competenciaSelecionada}
          transparent={true}
          animationType="fade"
        >
          <Pressable
            style={[styles.modalOverlay, { backgroundColor: theme.overlay }]}
            onPress={fecharDetalhes}
          >
            <Pressable
              style={[
                styles.detalhesCard,
                { backgroundColor: theme.cardBg, borderColor: theme.border },
              ]}
            >
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={fecharDetalhes}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color={theme.subText}
                />
              </TouchableOpacity>

              <View
                style={[
                  styles.detalhesIconWrapper,
                  { backgroundColor: `${theme.icon}15` },
                ]}
              >
                <MaterialCommunityIcons
                  name={competenciaSelecionada?.icone || "help"}
                  size={40}
                  color={theme.icon}
                />
              </View>

              <Text style={[styles.detalhesTitle, { color: theme.text }]}>
                {competenciaSelecionada?.titulo}
              </Text>

              <Text style={[styles.detalhesResumoModal, { color: theme.icon }]}>
                {competenciaSelecionada?.resumo}
              </Text>

              <Text
                style={[styles.detalhesDescription, { color: theme.subText }]}
              >
                {competenciaSelecionada?.descricao}
              </Text>
            </Pressable>
          </Pressable>
        </Modal>

        {/* 3. Modal de Contatos (Aberto clicando no Nome) */}
        <Modal
          visible={modalContatosVisivel}
          transparent={true}
          animationType="slide"
        >
          <Pressable
            style={[
              styles.modalOverlay,
              { backgroundColor: theme.overlay, justifyContent: "flex-end" },
            ]}
            onPress={() => setModalContatosVisivel(false)}
          >
            <Pressable
              style={[
                styles.contactCard,
                { backgroundColor: theme.contactBg, borderColor: theme.border },
              ]}
            >
              <View style={styles.contactHeader}>
                <Text style={[styles.contactTitle, { color: theme.text }]}>
                  Entre em Contato
                </Text>
                <TouchableOpacity
                  onPress={() => setModalContatosVisivel(false)}
                >
                  <MaterialCommunityIcons
                    name="close-circle-outline"
                    size={28}
                    color={theme.subText}
                  />
                </TouchableOpacity>
              </View>

              {/* Botão WhatsApp */}
              <TouchableOpacity
                style={[styles.contactBtn, { backgroundColor: "#25D366" }]}
                activeOpacity={0.8}
                onPress={() => abrirLink("http://wa.me/5541999089878")}
              >
                <MaterialCommunityIcons
                  name="whatsapp"
                  size={24}
                  color="#FFF"
                />
                <Text style={styles.contactBtnText}>WhatsApp</Text>
              </TouchableOpacity>

              {/* Botão LinkedIn */}
              <TouchableOpacity
                style={[styles.contactBtn, { backgroundColor: "#0A66C2" }]}
                activeOpacity={0.8}
                onPress={() =>
                  abrirLink(
                    "https://www.linkedin.com/in/gabriel-antunes-da-silva-b727b2310/",
                  )
                }
              >
                <MaterialCommunityIcons
                  name="linkedin"
                  size={24}
                  color="#FFF"
                />
                <Text style={styles.contactBtnText}>LinkedIn</Text>
              </TouchableOpacity>

              {/* Botão E-mail */}
              <TouchableOpacity
                style={[
                  styles.contactBtn,
                  { backgroundColor: isDarkMode ? "#334155" : "#E2E8F0" },
                ]}
                activeOpacity={0.8}
                onPress={() => abrirLink("mailto:g.antunes2002@gmail.com")}
              >
                <MaterialCommunityIcons
                  name="email-outline"
                  size={24}
                  color={isDarkMode ? "#FFF" : "#0F172A"}
                />
                <Text
                  style={[
                    styles.contactBtnText,
                    { color: isDarkMode ? "#FFF" : "#0F172A" },
                  ]}
                >
                  E-mail
                </Text>
              </TouchableOpacity>
            </Pressable>
          </Pressable>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  profileInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  profileImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 16,
  },
  nameHeaderContainer: {
    flex: 1,
    justifyContent: "center",
  },
  nameTouchArea: {
    flexDirection: "row",
    alignItems: "center",
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  nameChevron: {
    marginLeft: 4,
    marginTop: 2,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: "500",
    marginTop: 2,
  },
  themeBtn: {
    padding: 8,
    marginLeft: 12,
  },
  listContainer: {
    padding: 24,
    paddingBottom: 40,
  },
  card: {
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardMainTouchArea: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingRight: 4,
  },
  iconBg: {
    padding: 12,
    borderRadius: 12,
    marginRight: 14,
  },
  cardTextContainer: {
    flex: 1,
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
    flexWrap: "wrap",
  },
  cardResumo: {
    fontSize: 13,
    fontWeight: "400",
    lineHeight: 18, // Melhora a legibilidade quando o texto expande
  },
  chevronBtn: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  // Estilos da Expansão Fluida (Accordion)
  expandedContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 8,
  },
  accordionDescription: {
    fontSize: 14,
    lineHeight: 22,
  },

  // Estilos Comuns de Overlay Modal
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  expandedImage: {
    width: 280,
    height: 280,
    borderRadius: 140,
  },

  // Estilo Modal de Detalhes
  detalhesCard: {
    width: "100%",
    borderRadius: 24,
    padding: 32,
    alignItems: "center",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  closeBtn: {
    position: "absolute",
    top: 16,
    right: 16,
    padding: 8,
  },
  detalhesIconWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  detalhesTitle: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  detalhesResumoModal: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 16,
  },
  detalhesDescription: {
    fontSize: 15,
    lineHeight: 24,
    textAlign: "center",
  },

  // Estilo Modal de Contatos (Bottom Sheet Style)
  contactCard: {
    width: "100%",
    padding: 24,
    paddingBottom: Platform.OS === "ios" ? 40 : 24,
    borderRadius: 24,
    borderWidth: 1,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  contactHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  contactTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  contactBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  contactBtnText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 10,
  },
});
