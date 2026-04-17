# 📱 Lucas Sabino — Portfólio Mobile

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-0.81-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Expo-54-000020?style=for-the-badge&logo=expo&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Platform-Android%20%7C%20iOS-green?style=for-the-badge" />
</p>

<p align="center">
  Versão mobile do meu portfólio profissional de Engenharia de Software, construído com <strong>React Native</strong> e <strong>Expo</strong>. Design dark premium com animações fluidas e a mesma identidade visual do portfólio web.
</p>

---

## ✨ Visão Geral

Aplicativo mobile que apresenta minha trajetória profissional, habilidades técnicas, projetos em destaque e premiações na área de Engenharia de Software. Desenvolvido com foco em performance e experiência visual premium.

## 🎨 Design

| Elemento | Valor |
|----------|-------|
| **Background** | `#030406` (dark) |
| **Accent** | `#00f0ff` (cyan neon) |
| **Awards** | `#eab308` (gold) |
| **Tipografia** | System fonts (bold/black weights) |
| **Estilo** | Glassmorphism, neon accents, dark mode |

## 📋 Seções

### 🏠 Hero
- Nome em destaque com texto fantasma de fundo
- Badge "Engenharia de Software"
- Tags de especialidades (Java/Spring Boot, Microserviços, 1º Lugar SENAI)

### 📜 Marquee
- Strip animado contínuo com palavras-chave rolando horizontalmente
- Engenharia de Software, Microserviços, IoT Industrial, Arquitetura Hexagonal

### 👤 Sobre & Skills
- Descrição profissional completa
- Três categorias de habilidades organizadas em glass cards:
  - **01 // Backend**: Java, Spring Boot, PostgreSQL, SQL Server, API RESTful, Microsserviços, C# & .NET
  - **02 // Frontend**: React, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS
  - **03 // Soft Skills**: Git/GitHub, Visual Studio, Scrum/Ágil, Figma, Inglês (B2)

### 🏆 Trajetória & Prêmios
- Timeline vertical com dots pulsantes animados
- Formação em Engenharia de Software (UniSENAI PR)
- 🏆 Finalista Jornada FIEP 2026 — Grandes Indústrias (Valmet)
- 🏆 1º Lugar Jornada FIEP 2025 — Inovação Industrial Renault
- 🏆 1º Lugar Grand Prix SENAI — Projeto Delta WAN (IoT)
- Experiência em Suporte Técnico (Radiante Engenharia)

### 💻 Projetos em Destaque
9 projetos com cards interativos, links externos e tech tags:

| Projeto | Tipo | Tecnologias |
|---------|------|-------------|
| **Valmet Day@Shop** | Full Stack Lead | Java, Spring Boot, React |
| **Delta WAN (IoT)** | 🏆 1º Lugar SENAI | IoT, LoRaWAN, Hardware |
| **Sistema ALFA** | Front-End Lead | React, TypeScript, Tailwind |
| **Assistente Gemini AI** | Projeto Pessoal | LLM, Gemini 3.0, Prompt Eng. |
| **JavaStore** | Microserviços | Java 23, Spring Boot, RabbitMQ, Docker |
| **Sistema Jurídico** | Full Stack — SaaS | React, Java/Spring, Gemini AI, PostgreSQL |
| **Eurotrip Planner** | Algoritmos & ED | TypeScript, Vite, Canvas API |
| **AutoTech Manager** | Modelagem de Software | C++, UML, OOP |
| **Book Catalog** | Full Stack | React, Node.js, Express, SQLite |

### 📬 Contato
- Botão CTA "VAMOS CONVERSAR" (e-mail)
- Links para LinkedIn, GitHub e E-mail

## 🛠️ Tecnologias

- **React Native** 0.81 — Framework mobile cross-platform
- **Expo** 54 — Toolchain e runtime
- **TypeScript** 5.9 — Tipagem estática
- **Animated API** — Animações nativas (fade-in, pulsação, marquee)

### Dependências

```json
{
  "expo": "~54.0.33",
  "expo-status-bar": "~3.0.9",
  "react": "19.1.0",
  "react-native": "0.81.5"
}
```

> ⚡ Zero dependências externas além do Expo core — tudo construído com APIs nativas do React Native.

## 🚀 Como Rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (v18+)
- [Expo Go](https://expo.dev/go) instalado no celular (Android/iOS)
- NPM ou Yarn

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/Lucas-Sabino01/meu-portfolio-mobile.git

# 2. Entre na pasta do projeto
cd meu-portfolio

# 3. Instale as dependências
npm install
```

### Executando

```bash
# Iniciar o servidor de desenvolvimento
npx expo start
```

Após rodar, você verá um **QR Code** no terminal:

- **Android**: Abra o app **Expo Go** → Escaneie o QR Code
- **iOS**: Abra a **Câmera** → Escaneie o QR Code → Toque no link do Expo

### Comandos Úteis

| Comando | Descrição |
|---------|-----------|
| `npx expo start` | Inicia o servidor de desenvolvimento |
| `npx expo start --clear` | Inicia limpando o cache do Metro |
| `npx expo start --android` | Abre diretamente no emulador Android |
| `npx expo start --ios` | Abre diretamente no simulador iOS |
| `npx expo start --web` | Abre no navegador web |

### Atalhos no Terminal (durante execução)

| Tecla | Ação |
|-------|------|
| `r` | Recarregar o app |
| `m` | Abrir menu de dev |
| `a` | Abrir no Android |
| `w` | Abrir na web |
| `j` | Abrir debugger |

## 📁 Estrutura do Projeto

```
meu-portfolio/
├── App.tsx              # Componente principal (todas as seções)
├── index.ts             # Entry point do Expo
├── app.json             # Configurações do Expo
├── package.json         # Dependências e scripts
├── tsconfig.json        # Configuração do TypeScript
├── assets/              # Ícones e imagens do app
└── README.md            # Este arquivo
```

## 🎯 Features Técnicas

- **Animated API nativa** — Todas as animações usam `useNativeDriver: true` para performance de 60fps
- **Fade-In com delay escalonado** — Elementos aparecem suavemente conforme a seção é montada
- **Glow dots pulsantes** — Indicadores na timeline com animação loop infinito
- **Marquee horizontal** — Strip de texto com scroll contínuo via `Animated.timing`
- **Deep linking** — Toque nos projetos abre GitHub/YouTube diretamente
- **Cross-platform** — Estilos adaptados para Android e iOS via `Platform.select`
- **Zero dependências extras** — Apenas React Native + Expo core

## 📄 Licença

Este projeto é de uso pessoal. Sinta-se à vontade para usar como referência ou inspiração.

---

<p align="center">
  Feito com ☕ por <strong>Lucas Sabino</strong>
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/lucas-sabino-492571355">LinkedIn</a> •
  <a href="https://github.com/Lucas-Sabino01">GitHub</a> •
  <a href="mailto:lucas3sabino@gmail.com">Email</a>
</p>
