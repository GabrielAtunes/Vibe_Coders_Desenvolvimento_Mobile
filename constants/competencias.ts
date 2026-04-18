import { MaterialCommunityIcons } from "@expo/vector-icons";

export interface Competencia {
  id: string;
  titulo: string;
  descricao: string;
  icone: keyof typeof MaterialCommunityIcons.glyphMap;
}

export const minhasCompetencias: Competencia[] = [
  {
    id: "1",
    titulo: "Engenharia de Software",
    descricao:
      "Construção de aplicações modernas e escaláveis utilizando Python e React, com foco em código limpo e manutenibilidade.",
    icone: "code-tags",
  },
  {
    id: "2",
    titulo: "Análise de Dados",
    descricao:
      "Extração, tratamento e visualização de dados para apoiar a tomada de decisão estratégica e conectar negócios à tecnologia.",
    icone: "database-search",
  },
  {
    id: "3",
    titulo: "Logística & Supply Chain",
    descricao:
      "Integração de sistemas operacionais, gestão de estoque e otimização de processos de manutenção e controle de frota.",
    icone: "truck-delivery-outline",
  },
  {
    id: "4",
    titulo: "Design de Interfaces (UI/UX)",
    descricao:
      "Desenvolvimento de telas responsivas, modais e layouts dinâmicos, sempre priorizando a usabilidade e a clareza visual.",
    icone: "palette-swatch-outline",
  },
  {
    id: "5",
    titulo: "Persistência de Dados",
    descricao:
      "Modelagem de bancos de dados relacionais e armazenamento local seguro.",
    icone: "form-dropdown",
  },
  {
    id: "6",
    titulo: "Organização Ágil",
    descricao:
      "Estruturação de fluxos de trabalho ágeis, gestão de estado eficiente e construção de interfaces Kanban.",
    icone: "bulletin-board",
  },
];
