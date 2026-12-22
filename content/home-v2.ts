import type { Locale } from './dictionaries';

// Textos exclusivos da página inicial v2, em português e inglês.
// Publicações, trajetória, contato e SEO continuam nos arquivos de sempre.
export const homePhoto = '/images/retrato-v2.jpg';

interface HomeV2Content {
  nav: { label: string; about: string; areas: string };
  role: string;
  photoAlt: string;
  /** Título do Sobre: a segunda parte aparece em destaque. */
  aboutTitle: [string, string];
  bio: string[];
  facts: string[][];
  areasTitle: string;
  areas: string[][];
  publicationsTitle: string;
  thesisStatus: string;
  coauthorsPrefix: string;
  timelineTitle: [string, string];
  tracks: [string, string];
  today: string;
  timelineIntro: string;
  together: string[][];
}

const pt: HomeV2Content = {
  nav: { label: 'Seções', about: 'Sobre', areas: 'Atuação' },
  aboutTitle: ['Do curso técnico ao mestrado, do chão de fábrica à', 'cibersegurança industrial'],
  areasTitle: 'Áreas de atuação',
  publicationsTitle: 'Publicações e pesquisa',
  thesisStatus: 'Dissertação em andamento',
  coauthorsPrefix: 'Com',
  timelineTitle: ['Duas trilhas,', 'um só percurso'],
  tracks: ['Trilha profissional', 'Trilha acadêmica'],
  today: 'Hoje',
  role: 'Engenheiro de Cibersegurança de Sistemas de Controle Industrial na Shell, Rio de Janeiro. Pesquisador industrial.',
  photoAlt: 'Retrato de Izialber Muniz, sorrindo, de camisa branca',
  bio: [
    'Izi (Izialber) é engenheiro eletricista com atuação em automação e cibersegurança industrial (OT/IACS), credenciado como revisor ISA/IEC 62443.',
    'Sua trajetória começou como técnico e seguiu em paralelo com os estudos: graduação, pós-graduação e, mais recentemente, mestrado em Engenharia de Produção pelo CEFET/RJ, sempre conciliados com a atuação prática na indústria, incluindo passagem pela sede da Shell em Houston (EUA).',
    'Hoje, pesquisa temas de automação, IoT e conformidade regulatória na indústria.',
  ],
  facts: [
    ['ISA/IEC 62443', 'Revisor credenciado'],
    ['Shell, P&G e Michelin', 'Atuação na indústria desde 2012'],
    ['CEFET/RJ', 'Mestrado em andamento'],
  ],
  areas: [
    ['Cibersegurança OT/IACS', 'Proteção de sistemas de controle e automação industrial, foco da atuação na Shell desde 2019.'],
    ['ISA/IEC 62443 e conformidade', 'Revisor credenciado da norma e pesquisador de conformidade regulatória na indústria.'],
    ['Automação industrial e IoT', 'Da elétrica e instrumentação em projeto greenfield à revisão sistemática sobre IoT na América do Sul.'],
    ['Indústria 4.0 e formação em engenharia', 'Como os cursos de engenharia de produção respondem à Indústria 4.0 e às Diretrizes Curriculares Nacionais de 2019.'],
  ],
  timelineIntro:
    'Formação acadêmica e atuação profissional caminharam sempre juntas. Leia na horizontal: o que está lado a lado aconteceu ao mesmo tempo.',
  together: [
    ['2012', 'Estágio na Michelin no ano de conclusão do curso técnico'],
    ['2013 a 2021', 'Graduação feita enquanto trabalhava na P&G e depois na Shell'],
    ['Desde 2021', 'MBA e mestrado em paralelo com a cibersegurança industrial na Shell'],
  ],
};

const en: HomeV2Content = {
  nav: { label: 'Sections', about: 'About', areas: 'Expertise' },
  aboutTitle: ['From technical school to a master’s degree, from the shop floor to', 'industrial cybersecurity'],
  areasTitle: 'Areas of expertise',
  publicationsTitle: 'Publications and research',
  thesisStatus: 'Thesis in progress',
  coauthorsPrefix: 'With',
  timelineTitle: ['Two tracks,', 'one path'],
  tracks: ['Professional track', 'Academic track'],
  today: 'Today',
  role: 'Industrial Control Systems Cyber Security Engineer at Shell, Rio de Janeiro. Industrial researcher.',
  photoAlt: 'Portrait of Izialber Muniz, smiling, in a white shirt',
  bio: [
    'Izi (Izialber) is an electrical engineer working in industrial automation and OT/IACS cybersecurity, credentialed as an ISA/IEC 62443 reviewer.',
    'His path started as a technician and ran in parallel with continuous study: undergraduate degree, postgraduate specialization, and, most recently, a master’s in Production Engineering from CEFET/RJ, always alongside hands-on industry work, including a period at Shell’s headquarters in Houston, USA.',
    'He currently researches industrial automation, IoT, and regulatory compliance topics.',
  ],
  facts: [
    ['ISA/IEC 62443', 'Credentialed reviewer'],
    ['Shell, P&G and Michelin', 'Working in industry since 2012'],
    ['CEFET/RJ', 'Master’s in progress'],
  ],
  areas: [
    ['OT/IACS cybersecurity', 'Protecting industrial automation and control systems, the focus of his work at Shell since 2019.'],
    ['ISA/IEC 62443 and compliance', 'Credentialed reviewer of the standard and researcher of regulatory compliance in industry.'],
    ['Industrial automation and IoT', 'From electrical and instrumentation work on a greenfield project to a systematic review of IoT in South America.'],
    ['Industry 4.0 and engineering education', 'How production engineering programs respond to Industry 4.0 and to Brazil’s 2019 National Curriculum Guidelines.'],
  ],
  timelineIntro:
    'Academic training and professional practice have always moved together. Read across: whatever sits side by side happened at the same time.',
  together: [
    ['2012', 'Internship at Michelin in the year he completed technical school'],
    ['2013 to 2021', 'Bachelor’s degree earned while working at P&G and then Shell'],
    ['Since 2021', 'MBA and master’s alongside industrial cybersecurity at Shell'],
  ],
};

export const homeV2: Record<Locale, HomeV2Content> = { pt, en };
