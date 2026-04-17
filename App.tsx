import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Animated,
  Dimensions,
  Linking,
  Platform,
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const C = {
  bg: '#030406',
  bgCard: 'rgba(255,255,255,0.04)',
  accent: '#00f0ff',
  accentDim: 'rgba(0,240,255,0.12)',
  accentBorder: 'rgba(0,240,255,0.25)',
  yellow: '#eab308',
  yellowDim: 'rgba(234,179,8,0.12)',
  yellowBorder: 'rgba(234,179,8,0.3)',
  purple: '#a855f7',
  emerald: '#34d399',
  orange: '#f97316',
  white: '#FFFFFF',
  zinc300: '#d4d4d8',
  zinc400: '#a1a1aa',
  zinc500: '#71717a',
  zinc600: '#52525b',
  border: 'rgba(255,255,255,0.08)',
};

function FadeIn({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: any }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 700, delay, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 700, delay, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[{ opacity, transform: [{ translateY }] }, style]}>
      {children}
    </Animated.View>
  );
}

function GlowDot({ color = C.accent }: { color?: string }) {
  const scale = useRef(new Animated.Value(1)).current;
  const op = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scale, { toValue: 2, duration: 1000, useNativeDriver: true }),
          Animated.timing(op, { toValue: 0.2, duration: 1000, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(scale, { toValue: 1, duration: 1000, useNativeDriver: true }),
          Animated.timing(op, { toValue: 0.9, duration: 1000, useNativeDriver: true }),
        ]),
      ])
    ).start();
  }, []);

  return (
    <View style={{ width: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={{
          position: 'absolute',
          width: 14,
          height: 14,
          borderRadius: 7,
          backgroundColor: color,
          opacity: op,
          transform: [{ scale }],
        }}
      />
      <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: color }} />
    </View>
  );
}

function MarqueeStrip() {
  const tx = useRef(new Animated.Value(0)).current;
  const text = 'ENGENHARIA DE SOFTWARE  ///  MICROSERVIÇOS  ///  IoT INDUSTRIAL  ///  ARQUITETURA HEXAGONAL  ///  ';

  useEffect(() => {
    Animated.loop(
      Animated.timing(tx, { toValue: -SCREEN_WIDTH * 1.5, duration: 14000, useNativeDriver: true }),
    ).start();
  }, []);

  return (
    <View style={s.marquee}>
      <Animated.View style={[s.marqueeInner, { transform: [{ translateX: tx }] }]}>
        {[0, 1, 2, 3].map((i) => (
          <Text key={i} style={s.marqueeText}>{text}</Text>
        ))}
      </Animated.View>
    </View>
  );
}

function Badge({ label, accent }: { label: string; accent?: boolean }) {
  return (
    <View style={[s.badge, accent && { borderColor: C.accentBorder, backgroundColor: C.accentDim }]}>
      <Text style={[s.badgeText, accent && { color: C.accent }]}>{label}</Text>
    </View>
  );
}

const SKILLS = {
  backend: ['Java', 'Spring Boot', 'PostgreSQL', 'SQL Server', 'API RESTful', 'Microsserviços', 'C# & .NET'],
  frontend: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  tools: ['Git / GitHub', 'Visual Studio', 'Scrum / Ágil', 'Figma', 'Inglês (B2)'],
};

const TIMELINE = [
  { period: 'CURSANDO (2027)', title: 'Engenharia de Software', desc: 'UniSENAI PR - Formação com forte base em arquitetura de sistemas, metodologias ágeis e resolução de problemas complexos.', color: C.accent, icon: '🎓' },
  { period: 'FINALISTA JORNADA FIEP (2026)', title: 'Grandes Indústrias (Valmet)', desc: 'Desenvolvimento do projeto Valmet Day@Shop. Sistema de planejamento de manutenção com Gantt interativos e alertas em tempo real.', color: C.yellow, icon: '🏆' },
  { period: '1º LUGAR JORNADA FIEP (2025)', title: 'Inovação Industrial Renault', desc: 'Criação de uma solução de melhoria acústica sustentável desenvolvida exclusivamente para atender às demandas de linha da Renault.', color: C.yellow, icon: '🏆' },
  { period: '1º LUGAR GRAND PRIX SENAI', title: 'Projeto Delta WAN (IoT)', desc: 'Solução de comunicação offline via LoRaWAN focada em mineradoras, garantindo fluxo de dados crítico e segurança do trabalho em tempo real.', color: C.yellow, icon: '🏆' },
  { period: 'FEV 2022 - MAI 2022', title: 'Suporte Técnico', desc: 'Radiante Engenharia - Manutenção de hardware, montagem de infraestrutura e suporte técnico local como Jovem Aprendiz.', color: C.zinc500, icon: '💼' },
];

const PROJECTS = [
  { tag: 'FULL STACK LEAD', title: 'Valmet Day@Shop', desc: 'Sistema de planejamento de manutenção industrial com gráficos de Gantt interativos e notificações em tempo real.', techs: ['Java', 'Spring Boot', 'React'], color: C.accent, url: '' },
  { tag: '🏆 1º LUGAR GRAND PRIX SENAI', title: 'Delta WAN (IoT)', desc: 'Solução de comunicação offline via LoRaWAN para mineradoras, garantindo o fluxo de dados críticos e de segurança.', techs: ['IoT', 'LoRaWAN', 'Hardware'], color: C.yellow, url: 'https://www.youtube.com/watch?v=UGcp7Y4xO-k' },
  { tag: 'FRONT-END LEAD', title: 'Sistema ALFA', desc: 'WMS focado em UX para chão de fábrica, substituindo planilhas físicas e otimizando processos de fluxo fabril.', techs: ['React', 'TypeScript', 'Tailwind'], color: C.accent, url: 'https://github.com/Lucas-Sabino01/TecnoTooling-ALFA' },
  { tag: 'PROJETO PESSOAL', title: 'Assistente Gemini AI', desc: 'Chatbot de atendimento humanizado focado em engenharia de prompts para lidar com contextos de negócios.', techs: ['LLM', 'Gemini 3.0', 'Prompt Eng.'], color: C.emerald, url: 'https://github.com/Lucas-Sabino01/Project-Chatbot' },
  { tag: 'MICROSERVIÇOS', title: 'JavaStore', desc: 'Ecossistema e-commerce com 4 microsserviços, API Gateway centralizado, mensageria RabbitMQ e autenticação JWT.', techs: ['Java 23', 'Spring Boot', 'RabbitMQ', 'Docker'], color: C.accent, url: 'https://github.com/Lucas-Sabino01/javastore-workspace' },
  { tag: 'FULL STACK — SaaS', title: 'Sistema Jurídico', desc: 'Plataforma de gestão jurídica com Kanban, Agenda, Analytics e extração semântica de PDFs via Google Gemini.', techs: ['React', 'Java / Spring', 'Gemini AI', 'PostgreSQL'], color: C.purple, url: 'https://github.com/Lucas-Sabino01/Sistema-Juridico-Frontend' },
  { tag: 'ALGORITMOS & ESTRUTURA DE DADOS', title: 'Eurotrip Planner', desc: 'Visualizador interativo de grafos com Dijkstra e Prim, renderização em Canvas e animações de rota em tempo real.', techs: ['TypeScript', 'Vite', 'Canvas API'], color: C.accent, url: 'https://github.com/Lucas-Sabino01/Eurotrip-Planner-Visualizador-de-Grafos' },
  { tag: 'MODELAGEM DE SOFTWARE', title: 'AutoTech Manager', desc: 'Sistema de gestão de oficina mecânica com modelagem UML completa, cálculo automático de OS e protótipo visual.', techs: ['C++', 'UML', 'OOP'], color: C.orange, url: 'https://github.com/Lucas-Sabino01/AutoTech-Manager' },
  { tag: 'FULL STACK', title: 'Book Catalog', desc: 'Plataforma de gerenciamento de acervo bibliográfico com autenticação JWT, CRUD completo e dashboard de métricas.', techs: ['React', 'Node.js', 'Express', 'SQLite'], color: C.emerald, url: 'https://github.com/Lucas-Sabino01/Project-Book-Catalog' },
];

export default function App() {
  const open = (url: string) => { if (url) Linking.openURL(url); };

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} translucent />

      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <FadeIn style={s.header}>
          <Text style={s.logo}>LS<Text style={{ color: C.accent }}>.</Text></Text>
          <TouchableOpacity onPress={() => open('mailto:lucas3sabino@gmail.com')} style={s.headerBtn}>
            <Text style={s.headerBtnText}>✉  Contato</Text>
          </TouchableOpacity>
        </FadeIn>

        <View style={s.hero}>
          <Text style={s.heroBgText}>LUCAS{'\n'}SABINO</Text>

          <FadeIn delay={200} style={{ zIndex: 2, alignItems: 'center' }}>
            <Text style={s.heroName}>Lucas{'\n'}Sabino</Text>
          </FadeIn>

          <FadeIn delay={400} style={{ zIndex: 2 }}>
            <View style={s.heroBadge}>
              <Text style={s.heroBadgeText}>ENGENHARIA DE SOFTWARE</Text>
            </View>
          </FadeIn>

          <FadeIn delay={600} style={{ zIndex: 2 }}>
            <View style={s.heroTags}>
              <View style={s.heroTag}>
                <Text style={s.heroTagText}>Java / Spring Boot</Text>
              </View>
              <View style={[s.heroTag, { borderColor: C.accentBorder, backgroundColor: C.accentDim }]}>
                <Text style={[s.heroTagText, { color: C.accent }]}>Microserviços</Text>
              </View>
              <View style={[s.heroTag, { borderColor: C.yellowBorder, backgroundColor: C.yellowDim }]}>
                <Text style={[s.heroTagText, { color: C.yellow }]}>🏆 1º Lugar SENAI</Text>
              </View>
            </View>
          </FadeIn>
        </View>

        <MarqueeStrip />

        <View style={s.section}>
          <FadeIn>
            <View style={s.card}>
              <Text style={s.sectionTitle}>
                Soluções reais{'\n'}para desafios{'\n'}
                <Text style={s.dimText}>Complexos.</Text>
              </Text>

              <View style={s.neonLine} />

              <Text style={s.aboutDesc}>
                Desenvolvedor Full Stack premiado por inovação industrial. Tenho experiência prática em criar
                pontes entre a engenharia de software sólida e a inovação — desde sistemas de gestão{' '}
                <Text style={s.bold}>WMS</Text> a <Text style={s.bold}>IoT (LoRaWAN)</Text> e integrações com{' '}
                <Text style={s.bold}>Inteligência Artificial</Text>.
              </Text>

              <FadeIn delay={100}>
                <View style={s.skillBox}>
                  <Text style={s.skillLabel}>01 // BACKEND</Text>
                  <View style={s.skillsRow}>
                    {SKILLS.backend.map((sk) => <Badge key={sk} label={sk} accent />)}
                  </View>
                </View>
              </FadeIn>
              <FadeIn delay={200}>
                <View style={s.skillBox}>
                  <Text style={s.skillLabel}>02 // FRONTEND</Text>
                  <View style={s.skillsRow}>
                    {SKILLS.frontend.map((sk) => <Badge key={sk} label={sk} accent />)}
                  </View>
                </View>
              </FadeIn>
              <FadeIn delay={300}>
                <View style={s.skillBox}>
                  <Text style={s.skillLabel}>03 // SOFT SKILLS</Text>
                  <View style={s.skillsRow}>
                    {SKILLS.tools.map((sk) => <Badge key={sk} label={sk} />)}
                  </View>
                </View>
              </FadeIn>
            </View>
          </FadeIn>
        </View>
        <View style={s.section}>
          <FadeIn>
            <View style={s.card}>
              <Text style={s.sectionTitle}>
                Trajetória &{'\n'}
                <Text style={[s.dimText, { color: C.yellow }]}>Prêmios</Text>
              </Text>
              <View style={{ marginTop: 28 }}>
                {TIMELINE.map((item, i) => (
                  <FadeIn key={i} delay={i * 120}>
                    <View style={[s.tlItem, { borderLeftColor: item.color + '44' }]}>
                      <View style={s.tlDotRow}>
                        <GlowDot color={item.color} />
                        <Text style={[s.tlPeriod, { color: item.color }]}>
                          {item.icon} {item.period}
                        </Text>
                      </View>
                      <Text style={s.tlTitle}>{item.title}</Text>
                      <Text style={s.tlDesc}>{item.desc}</Text>
                    </View>
                  </FadeIn>
                ))}
              </View>
            </View>
          </FadeIn>
        </View>
        <View style={s.section}>
          <FadeIn>
            <Text style={s.sectionTitle}>
              Projetos em{'\n'}
              <Text style={s.dimText}>Destaque.</Text>
            </Text>
          </FadeIn>

          <View style={{ marginTop: 20 }}>
            {PROJECTS.map((p, i) => (
              <FadeIn key={i} delay={i * 80}>
                <TouchableOpacity
                  activeOpacity={p.url ? 0.7 : 1}
                  onPress={() => p.url && open(p.url)}
                  style={[s.projCard, { borderColor: p.color + '30' }]}
                >
                  <View style={s.projTagRow}>
                    <Text style={[s.projTag, { color: p.color }]}>{p.tag}</Text>
                    {p.url ? <Text style={{ color: C.zinc500, fontSize: 12 }}>↗</Text> : null}
                  </View>
                  <Text style={s.projTitle}>{p.title}</Text>
                  <Text style={s.projDesc}>{p.desc}</Text>
                  <View style={s.projTechs}>
                    {p.techs.map((t) => (
                      <View key={t} style={s.techTag}>
                        <Text style={s.techTagText}>{t}</Text>
                      </View>
                    ))}
                  </View>
                </TouchableOpacity>
              </FadeIn>
            ))}
          </View>
        </View>

        <View style={[s.section, { alignItems: 'center', paddingBottom: 50, paddingTop: 50 }]}>
          <FadeIn style={{ alignItems: 'center', width: '100%' }}>
            <Text style={s.contactGhost}>START{'\n'}PROJECT</Text>

            <TouchableOpacity
              onPress={() => open('mailto:lucas3sabino@gmail.com')}
              activeOpacity={0.8}
              style={s.ctaBtn}
            >
              <Text style={s.ctaText}>VAMOS CONVERSAR →</Text>
            </TouchableOpacity>

            <View style={s.contactLinks}>
              <TouchableOpacity style={s.contactLink} onPress={() => open('https://www.linkedin.com/in/lucas-sabino-492571355')}>
                <Text style={s.contactLinkText}>🔗  LinkedIn</Text>
              </TouchableOpacity>
              <TouchableOpacity style={s.contactLink} onPress={() => open('https://github.com/Lucas-Sabino01')}>
                <Text style={s.contactLinkText}>💻  GitHub</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[s.contactLink, { borderColor: C.accentBorder, backgroundColor: C.accentDim }]} onPress={() => open('mailto:lucas3sabino@gmail.com')}>
                <Text style={[s.contactLinkText, { color: C.accent }]}>✉  Email</Text>
              </TouchableOpacity>
            </View>
          </FadeIn>

          <Text style={s.footer}>© {new Date().getFullYear()} Lucas Sabino — React Native & Expo</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: C.bg,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 20 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 50 : 56,
    paddingBottom: 10,
  },
  logo: {
    fontSize: 24,
    fontWeight: '900',
    color: C.white,
    letterSpacing: -0.5,
  },
  headerBtn: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: C.accentBorder,
    borderRadius: 12,
    backgroundColor: C.accentDim,
  },
  headerBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: C.accent,
  },

  hero: {
    minHeight: 420,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 30,
    position: 'relative',
  },
  heroBgText: {
    position: 'absolute',
    fontSize: 80,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.04)',
    textAlign: 'center',
    letterSpacing: -6,
    lineHeight: 74,
  },
  heroName: {
    fontSize: 60,
    fontWeight: '900',
    color: C.white,
    textAlign: 'center',
    letterSpacing: -3,
    lineHeight: 58,
    textShadowColor: 'rgba(0,0,0,0.9)',
    textShadowOffset: { width: 0, height: 8 },
    textShadowRadius: 25,
  },
  heroBadge: {
    marginTop: 22,
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: 'rgba(3,4,6,0.8)',
  },
  heroBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: C.white,
    letterSpacing: 4,
  },
  heroTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 18,
  },
  heroTag: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  heroTagText: {
    fontSize: 11,
    fontWeight: '500',
    color: C.white,
  },

  marquee: {
    width: '100%',
    overflow: 'hidden',
    backgroundColor: C.accentDim,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: C.accentBorder,
  },
  marqueeInner: { flexDirection: 'row' },
  marqueeText: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(0,240,255,0.45)',
    letterSpacing: 3,
  },

  section: { paddingHorizontal: 16, paddingTop: 36 },

  card: {
    backgroundColor: 'rgba(3,4,6,0.8)',
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 24,
    padding: 22,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.5, shadowRadius: 24 },
      android: { elevation: 10 },
    }),
  },
  sectionTitle: {
    fontSize: 34,
    fontWeight: '900',
    color: C.white,
    letterSpacing: -1.5,
    lineHeight: 38,
  },
  dimText: {
    color: C.zinc600,
    fontWeight: '900',
  },
  neonLine: {
    width: 56,
    height: 3,
    backgroundColor: C.accent,
    marginTop: 18,
    marginBottom: 18,
    borderRadius: 2,
    ...Platform.select({
      ios: { shadowColor: C.accent, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.9, shadowRadius: 10 },
      android: { elevation: 4 },
    }),
  },
  aboutDesc: {
    fontSize: 15,
    color: C.zinc300,
    lineHeight: 24,
    fontWeight: '300',
    marginBottom: 20,
  },
  bold: { fontWeight: '700', color: C.white },

  skillBox: {
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 18,
    marginBottom: 10,
    backgroundColor: 'rgba(3,4,6,0.5)',
  },
  skillLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: C.accent,
    letterSpacing: 2,
    marginBottom: 10,
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  badge: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
    color: C.zinc300,
  },

  tlItem: {
    borderLeftWidth: 2,
    paddingLeft: 18,
    paddingBottom: 26,
    marginLeft: 9,
  },
  tlDotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
    marginLeft: -28,
  },
  tlPeriod: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  tlTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: C.white,
    marginBottom: 5,
  },
  tlDesc: {
    fontSize: 13,
    color: C.zinc400,
    lineHeight: 20,
    fontWeight: '300',
  },

  projCard: {
    backgroundColor: C.bgCard,
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
  },
  projTagRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  projTag: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  projTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: C.white,
    marginBottom: 6,
  },
  projDesc: {
    fontSize: 13,
    color: C.zinc400,
    lineHeight: 20,
    fontWeight: '300',
    marginBottom: 12,
  },
  projTechs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  techTag: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  techTagText: {
    fontSize: 11,
    fontWeight: '500',
    color: C.zinc300,
  },

  contactGhost: {
    fontSize: 52,
    fontWeight: '900',
    color: 'rgba(255,255,255,0.04)',
    textAlign: 'center',
    letterSpacing: -3,
    lineHeight: 50,
    position: 'absolute',
    top: -10,
  },
  ctaBtn: {
    marginTop: 50,
    paddingHorizontal: 36,
    paddingVertical: 18,
    borderRadius: 100,
    backgroundColor: C.white,
    ...Platform.select({
      ios: { shadowColor: C.white, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 16 },
      android: { elevation: 8 },
    }),
  },
  ctaText: {
    fontSize: 15,
    fontWeight: '900',
    color: C.bg,
    letterSpacing: 3,
  },
  contactLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginTop: 22,
  },
  contactLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  contactLinkText: {
    fontSize: 13,
    fontWeight: '700',
    color: C.white,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  footer: {
    fontSize: 10,
    color: C.zinc600,
    marginTop: 36,
    textAlign: 'center',
  },
});