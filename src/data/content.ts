export interface NavItem {
  label: string;
  href: string;
}

export type TopicIconName =
  | 'depressao'
  | 'ansiedade'
  | 'alimentar'
  | 'luto'
  | 'relacionamento'
  | 'autoestima';

export interface TherapyTopic {
  id: string;
  icon: TopicIconName;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const WHATSAPP_NUMBER = '555196450695';
const WHATSAPP_DEFAULT_MESSAGE =
  'Olá, Eduarda! Vim pelo seu site e gostaria de saber mais sobre a psicoterapia online.';

export const SITE_INFO = {
  name: 'Eduarda Priebe',
  role: 'Psicóloga',
  crp: 'CRP 07/43941',
  approach: 'Orientação Psicanalítica',
  location: 'Atendimento Online · São Valentim do Sul, RS',
  email: 'whandgerw@yahoo.com.br',
  emailHref: 'mailto:whandgerw@yahoo.com.br',
  instagramHandle: '@psi.eduardapriebe',
  instagramHref:
    'https://www.instagram.com/psi.eduardapriebe?igsh=a2w0cmdwb2kweHpv',
  whatsappDisplay: '(51) 9645-0695',
  whatsappHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_DEFAULT_MESSAGE,
  )}`,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Demandas', href: '#demandas' },
  { label: 'Psicoterapia', href: '#psicoterapia' },
  { label: 'Sobre mim', href: '#sobre' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export const HERO_CONTENT = {
  eyebrow: 'Psicoterapia Online · Orientação Psicanalítica',
  headlinePrefix: 'Um espaço seguro para falar, ',
  headlineEmphasis: 'se escutar',
  headlineSuffix: ' e dar sentido ao que você sente.',
  subtitle:
    'Atendimento psicológico online por videochamada, com escuta ética e acolhedora no seu tempo e à sua maneira.',
  primaryCta: 'Agendar conversa pelo WhatsApp',
  secondaryCta: 'Como funciona',
  highlights: [
    { label: 'Sessões de 50 min', detail: 'Via videochamada' },
    { label: '100% online', detail: 'De onde você estiver' },
    { label: 'Sigilo profissional', detail: 'CRP 07/43941' },
  ],
} as const;

export const TOPICS_CONTENT = {
  eyebrow: '01 · Acolhimento',
  title: 'A psicoterapia pode ser um espaço para falar sobre diferentes questões',
  lead: 'Cada sofrimento tem uma história singular. Na escuta clínica, você encontra abertura para elaborar aquilo que pesa no seu cotidiano, sem julgamentos.',
  items: [
    {
      id: 'depressao',
      icon: 'depressao',
      title: 'Depressão',
      description:
        'Acolhimento cuidadoso para períodos de tristeza persistente, desânimo, cansaço emocional e dificuldade de encontrar sentido.',
    },
    {
      id: 'ansiedade',
      icon: 'ansiedade',
      title: 'Ansiedade',
      description:
        'Um lugar para desacelerar e compreender angústias, preocupações constantes, aperto no peito e a sensação de sobrecarga.',
    },
    {
      id: 'transtornos-alimentares',
      icon: 'alimentar',
      title: 'Transtornos Alimentares',
      description:
        'Escuta sensível sobre a relação com o corpo, com a alimentação e com os afetos que atravessam o jeito de se cuidar.',
    },
    {
      id: 'luto-e-perda',
      icon: 'luto',
      title: 'Luto e Perda',
      description:
        'Sustentação respeitosa para atravessar despedidas, rupturas significativas e mudanças que transformam a vida.',
    },
    {
      id: 'relacionamentos',
      icon: 'relacionamento',
      title: 'Relacionamentos',
      description:
        'Reflexão sobre vínculos afetivos, familiares e profissionais, compreendendo limites, conflitos e padrões que se repetem.',
    },
    {
      id: 'baixa-autoestima',
      icon: 'autoestima',
      title: 'Baixa Autoestima',
      description:
        'Construção de um olhar mais autêntico e gentil sobre quem você é, fortalecendo sua autonomia e confiança.',
    },
  ] satisfies TherapyTopic[],
};

export const ONLINE_THERAPY_CONTENT = {
  eyebrow: '02 · Psicoterapia Online',
  title: 'Um encontro de escuta no conforto do seu espaço',
  paragraphs: [
    'A psicoterapia online é realizada por meio de videochamadas, com duração de 50 minutos. Assim como no formato presencial, oferece um espaço de escuta e acolhimento, onde você pode falar sobre o que te atravessa, no seu tempo e à sua maneira.',
    'Com a possibilidade de acontecer de onde você estiver, traz mais flexibilidade para a sua rotina e pode ser uma alternativa para quem tem dificuldade de deslocamento ou prefere estar no próprio ambiente.',
  ],
  steps: [
    {
      number: '01',
      title: 'Primeiro contato',
      description:
        'Você envia uma mensagem pelo WhatsApp para alinharmos horários disponíveis e tirar dúvidas iniciais.',
    },
    {
      number: '02',
      title: 'Sessão por videochamada',
      description:
        'No dia combinado, nos encontramos em uma chamada privada de 50 minutos com total sigilo profissional.',
    },
    {
      number: '03',
      title: 'Continuidade no seu tempo',
      description:
        'Juntas construímos o percurso terapêutico, respeitando sua história, sua rotina e sua singularidade.',
    },
  ] satisfies ProcessStep[],
};

export const ABOUT_CONTENT = {
  eyebrow: '03 · Sobre mim',
  title: 'Eduarda Priebe',
  subtitle: 'Psicóloga clínica · CRP 07/43941 · Orientação Psicanalítica',
  paragraphs: [
    'Esse interesse pela psicologia me acompanha desde cedo, sustentado pela escuta de histórias e pela atenção à complexidade que atravessa cada sujeito. Foi ao longo da minha formação e dos anos de estágio que pude dar forma a esse interesse, atuando em diferentes contextos, desde o trabalho com grupos até o atendimento clínico de crianças, adolescentes e adultos.',
    'Essas experiências me colocaram em contato com histórias singulares e contribuíram para a construção de um olhar sensível às formas de sofrimento e às possibilidades que se abrem quando alguém encontra um espaço de escuta. Além da clínica, atuo na rede pública de saúde, na Unidade Básica de Saúde de São Valentim do Sul, onde desenvolvo atendimentos e atividades voltadas ao cuidado em saúde mental.',
    'Minha prática é orientada pela psicanálise, oferecendo um espaço de acolhimento e reflexão, no qual cada pessoa pode construir novos sentidos sobre si e sua história.',
  ],
  credentials: [
    {
      title: 'Orientação Psicanalítica',
      detail: 'Escuta singular voltada à elaboração subjetiva e construção de novos sentidos.',
    },
    {
      title: 'Experiência Clínica e em Grupos',
      detail: 'Atendimento a crianças, adolescentes e adultos em diferentes contextos.',
    },
    {
      title: 'Rede Pública de Saúde',
      detail: 'Atuação em cuidado de saúde mental na UBS de São Valentim do Sul (RS).',
    },
  ],
};

export const FAQ_CONTENT = {
  eyebrow: '04 · Dúvidas Frequentes',
  title: 'Perguntas comuns antes de começar',
  lead: 'Iniciar um processo terapêutico costuma despertar dúvidas práticas. Reuni abaixo as respostas mais frequentes para ajudar você a dar o primeiro passo com tranquilidade.',
  items: [
    {
      id: 'primeira-sessao',
      question: 'Como funciona a primeira sessão?',
      answer:
        'A primeira conversa é um momento de acolhimento inicial para você contar, no seu ritmo, o que te trouxe até a terapia e o que está vivendo hoje. Também alinhamos questões práticas como frequência, horários e combinados do acompanhamento.',
    },
    {
      id: 'sigilo-online',
      question: 'O atendimento online tem o mesmo sigilo do presencial?',
      answer:
        'Sim. A psicoterapia online segue rigorosamente o Código de Ética Profissional do Psicólogo e a regulamentação do Conselho Federal de Psicologia (CFP). Tudo o que é falado em sessão permanece em absoluto sigilo.',
    },
    {
      id: 'preparacao',
      question: 'O que preciso preparar para a videochamada?',
      answer:
        'Basta um celular, tablet ou computador com conexão estável à internet e um local reservado onde você se sinta à vontade para falar com privacidade. Fones de ouvido ajudam a tornar o momento ainda mais confortável.',
    },
    {
      id: 'duracao-frequencia',
      question: 'Qual é a duração e a frequência das sessões?',
      answer:
        'Cada sessão tem duração de 50 minutos. Em geral, os encontros acontecem semanalmente para sustentar a continuidade do trabalho clínico, mas podemos conversar sobre a frequência mais adequada ao seu momento.',
    },
    {
      id: 'agendamento-valores',
      question: 'Como faço para saber valores e horários disponíveis?',
      answer:
        'De acordo com as diretrizes do Conselho Federal de Psicologia, informações sobre valores e disponibilidade são combinadas diretamente no atendimento individual. Basta enviar uma mensagem pelo WhatsApp para conversarmos.',
    },
  ] satisfies FaqItem[],
};

export const CTA_CONTENT = {
  eyebrow: 'Agende um horário',
  title: 'Quando sentir que é hora de começar, estou aqui para ouvir.',
  description:
    'Envie uma mensagem pelo WhatsApp para consultar disponibilidade de horários ou tirar dúvidas sobre a psicoterapia online.',
  primaryCta: 'Conversar no WhatsApp',
  secondaryCta: 'Acompanhar no Instagram',
} as const;
