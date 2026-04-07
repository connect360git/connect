import {
  Eye,
  Target,
  Zap,
  TrendingUp,
  BarChart3,
  Users,
  Globe,
  Rocket,
  Lightbulb,
  Heart,
} from "lucide-react";

// SVG path data for WhatsApp icon — shared between Footer and WhatsAppButton
export const WHATSAPP_ICON_PATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

export const NAV_ITEMS = [
  { label: "Início", href: "#inicio" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Serviços", href: "#servicos" },
  { label: "Quem Somos", href: "#quem-somos" },
  { label: "Contato", href: "#contato" },
];

export const PAINS = [
  "Já tentaram agência que só fazia post sem resultado",
  "Gastaram em anúncios sem saber se estava funcionando",
  "Não tinham método para atrair novos clientes",
  "Ainda não encontrou uma agência completa que transmita confiança de verdade?",
];

export const FOOTER_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Quem Somos", href: "#quem-somos" },
  { label: "Contato", href: "#contato" },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Diagnóstico Estratégico",
    description:
      "Entendemos seu negócio, seu mercado e seus objetivos antes de investir um real. Nada de solução genérica.",
    icon: Eye,
  },
  {
    number: "02",
    title: "Plano Personalizado",
    description:
      "Montamos uma estratégia sob medida para o seu momento, seu orçamento e seu público — seja no Brasil ou no exterior.",
    icon: Target,
  },
  {
    number: "03",
    title: "Execução com Acompanhamento",
    description:
      "Nossa equipe executa e você acompanha tudo em tempo real. Sem sumir, sem enrolação.",
    icon: Zap,
  },
  {
    number: "04",
    title: "Resultados e Escala",
    description:
      "Medimos, ajustamos e escalamos o que funciona. ROI claro, decisões baseadas em dados.",
    icon: TrendingUp,
  },
];

export const SERVICES = [
  {
    icon: Target,
    title: "Tráfego Pago",
    description:
      "Campanhas no Google e Meta que geram clientes reais, não apenas cliques. Cada real investido é monitorado e otimizado para o maior retorno possível.",
    image: "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774550382/2_iqrzbs.png",
    imageDesktop: "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774740947/desktop_trafego_ziokdt.png",
  },
  {
    icon: Users,
    title: "Social Media",
    description:
      "Gestão estratégica das suas redes sociais com foco em posicionamento, engajamento e conversão — não só em \"curtidas\".",
    image: "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774550383/1_vwezcc.png",
    imageDesktop: "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774740953/desktop_social_qe7lar.png",
  },
  {
    icon: Globe,
    title: "Criação de Sites e Landing Pages",
    description:
      "Sites e páginas que vendem enquanto você dorme. Desenvolvidos para converter, não apenas para parecer bonitos.",
    image: "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774550384/3_ju2ezu.png",
    imageDesktop: "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774740953/descktop_site_uxrenh.png",
  },
  {
    icon: Lightbulb,
    title: "Branding e Design Gráfico",
    description:
      "Identidade visual que comunica quem você é antes mesmo de você falar. Do logo ao material completo da marca.",
    image: "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774550383/5_ulxkyu.png",
    imageDesktop: "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774740945/descktop_brandi_yor7mc.png",
  },
  {
    icon: Rocket,
    title: "Consultoria Estratégica",
    description:
      "Para quem quer clareza antes de agir. Analisamos seu negócio, seu funil e seu posicionamento e entregamos um plano de ação prático.",
    image: "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774550383/8_t9ttvq.png",
    imageDesktop: "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774740954/descktop_consultoria_ecckg2.png",
  },
];

export const DIFFERENTIALS = [
  {
    icon: BarChart3,
    title: "Resultado mensurável, sempre",
    description:
      "Você sabe exatamente o que está funcionando. Relatórios claros, métricas reais e ROI visível — sem enrolação e sem achismo.",
  },
  {
    icon: Target,
    title: "Estratégia feita para você",
    description:
      "Nada de pacote pronto. Cada estratégia é construída do zero para o seu negócio, seu público e seu momento.",
  },
  {
    icon: Heart,
    title: "Atendimento próximo e humanizado",
    description:
      "Você tem acesso direto à equipe. Respondemos rápido, falamos a sua língua e tratamos o seu negócio como se fosse o nosso.",
  },
  {
    icon: Globe,
    title: "Entendemos o empreendedor brasileiro em qualquer lugar",
    description:
      "Brasil, EUA, Irlanda, Portugal, Austrália — atendemos onde você estiver, com estratégias adaptadas ao seu contexto e ao seu mercado.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Renata Meirelles",
    role: "Sócia-proprietária",
    company: "Studio Raízes Arquitetura",
    location: "Curitiba, Brasil",
    text: "Investimos R$ 12 mil em tráfego antes de encontrar a Connect e não víamos retorno. Em 90 dias com eles, nosso faturamento via leads online cresceu 340%. Agora fechamos 3x mais contratos por mês. Estratégia que funciona de verdade.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Carlos Eduardo Santos",
    role: "Fundador e CEO",
    company: "Clínica Odonto Prime",
    location: "Belo Horizonte, Brasil",
    text: "Minha clínica tinha 2 unidades e queria expandir. A Connect montou uma campanha de Google Ads segmentada que trouxe 180 novos pacientes no primeiro mês. Hoje somos 5 unidades e o custo por aquisição caiu 60%.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Ana Beatriz Oliveira",
    role: "Diretora Comercial",
    company: "Imobiliária Horizonte",
    location: "Campinas, Brasil",
    text: "O mercado imobiliário é competitivo e a Connect entendeu isso. Em 4 meses, nossos leads qualificados aumentaram 520% e o custo por lead diminuiu pela metade. Viraram extensão do nosso time de vendas.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Pedro Henrique Alves",
    role: "CEO",
    company: "FitPro Academias",
    location: "Goiânia, Brasil",
    text: "Tentamos 3 agências diferentes e nenhuma entregou resultados mensuráveis. A Connect mostrou o que estava errado desde o primeiro diagnóstico. Em 2 meses, matrículas novas subiram 210% só com tráfego pago no Instagram.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Juliana Ferreira Costa",
    role: "Fundadora",
    company: "NutriVida Clínica Integrada",
    location: "Salvador, Brasil",
    text: "Eu já tinha Instagram com 15 mil seguidores, mas não convertia em clientes. A Connect reestruturou todo meu funil e em 3 meses passei de 8 para 45 consultas por mês. O ROI foi de 8x sobre o investimento.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Ricardo Barbosa",
    role: "Diretor de Operações",
    company: "AutoCentro Premium",
    location: "Porto Alegre, Brasil",
    text: "Nosso e-commerce de autopeças faturava R$ 80k/mês. Depois de 6 meses com a Connect, passamos para R$ 320k. Eles otimizaram campanhas, reescreveram páginas de produto e implementaram remarketing que realmente funciona.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Fernanda Lima Ribeiro",
    role: "Head de Marketing",
    company: "TechBridge Software",
    location: "São Paulo, Brasil",
    text: "Contratamos a Connect para gerenciar nosso LinkedIn Ads e conteúdo B2B. Em 90 dias, demos 3x mais demos qualificadas e o custo por oportunidade caiu 55%. A comunicação é impecável e os relatórios semanais são super claros.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Lucas Gabriel Ferreira",
    role: "Proprietário",
    company: "Empório Gaúcho Delivery",
    location: "Florianópolis, Brasil",
    text: "Meu restaurante fazia 120 pedidos por semana. A Connect criou campanhas geolocalizadas e promoções segmentadas. Em 60 dias, passamos para 380 pedidos por semana. O investimento se pagou na primeira quinzena.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Mariana Rocha Leal",
    role: "Sócia-fundadora",
    company: "Clínica Harmonize",
    location: "Recife, Brasil",
    text: "Abrimos a clínica há 1 ano e estávamos sem pacientes. A Connect montou toda nossa estratégia digital do zero — branding, social media e tráfego. Em 5 meses, nossa agenda está 85% preenchida e já planejamos a segunda unidade.",
    avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=200&auto=format&fit=crop",
  },
];

export const FAQS = [
  {
    question: "A Connect atende empresas fora do Brasil?",
    answer:
      "Sim! Atendemos empreendedores brasileiros em qualquer lugar do mundo — EUA, Irlanda, Portugal, Austrália e onde mais você estiver. Nossa comunicação e estratégias são adaptadas para cada mercado.",
  },
  {
    question: "Qual o investimento mínimo para começar?",
    answer:
      "Depende do serviço e do momento do seu negócio. Fazemos um diagnóstico gratuito para entender sua realidade e apresentar uma proposta que faça sentido para você.",
  },
  {
    question: "Em quanto tempo vejo resultados?",
    answer:
      "Para tráfego pago, os primeiros resultados aparecem entre 7 e 30 dias. Para SEO e branding, o crescimento é consistente e de médio a longo prazo. Somos transparentes sobre isso desde o início.",
  },
  {
    question: "Como funciona o acompanhamento após o início do projeto?",
    answer:
      "Você terá acesso contínuo à nossa equipe, relatórios periódicos e reuniões de alinhamento conforme o seu plano. Nada de sumir depois de fechar o contrato.",
  },
  {
    question: "Preciso ter um site para começar a anunciar?",
    answer:
      "Não necessariamente. Avaliamos o seu caso e indicamos o caminho mais eficiente — às vezes uma landing page simples já resolve. Mas se precisar de um site, a gente também faz. 😉",
  },
];

// ============================================
// SITE URLS — Centralized to avoid hardcoding
// ============================================

export const SITE_URLS = {
  whatsapp: 'https://wa.me/message/C2GKBHZHLXMCI1',
  instagram: 'https://www.instagram.com/connect.agenciabr/',
  facebook: 'https://www.facebook.com/ConnectMarketingEUA/',
  logo: 'https://res.cloudinary.com/dp01xnzyp/image/upload/v1774485062/logo_connect_rbtylf.png',
  bgCiano: 'https://res.cloudinary.com/dp01xnzyp/image/upload/q_auto/f_auto/v1775192420/fundo_ciano_connect_ut18ww.png',
  teamPhoto: 'https://res.cloudinary.com/dp01xnzyp/image/upload/v1774483643/equipe.png',
} as const;

export const COUNTRIES = [
  "Brasil",
  "Estados Unidos",
  "Irlanda",
  "Portugal",
  "Austrália",
  "Canadá",
  "Reino Unido",
  "Outro",
];

export const CLIENT_LOGOS = [
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493278/CLIENTES_1_tozicp.png",
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493278/CLIENTES_2_b7skkn.png",
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493278/CLIENTES_3_s1jk2j.png",
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493279/CLIENTES_4_pjrv9f.png",
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493279/CLIENTES_5_kqa6js.png",
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493282/CLIENTES_7_lgx0m7.png",
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493280/CLIENTES_6_tuwp35.png",
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493283/CLIENTES_8_r7fvpg.png",
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493282/CLIENTES_9_qonfcx.png",
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493283/CLIENTES_10_tvqitg.png",
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493284/CLIENTES_11_cjvqba.png",
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493285/CLIENTES_12_lualpy.png",
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493435/CLIENTES_13_nyi4v4.png",
  "https://res.cloudinary.com/dp01xnzyp/image/upload/v1774493436/CLIENTES_14_fxc5ib.png",
];
