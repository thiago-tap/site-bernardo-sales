export type AreaSlug = 'familia' | 'inventario-e-sucessoes' | 'imoveis' | 'nacionalidade-e-vistos'

export type AreaDef = {
  slug: AreaSlug
  rota: `/${AreaSlug}/`
  nome: string
  /** Nomes de pacote no painel que casam com esta área */
  aliases: string[]
  resumo: string
  headline: string
  apoio: string
  resolve: string[]
  etapas: Array<{ titulo: string; texto: string }>
  mensagemWhatsapp: string
}

export const areas: AreaDef[] = [
  {
    slug: 'familia',
    rota: '/familia/',
    nome: 'Direito de Família',
    aliases: ['Família', 'Direito de Família', 'familia'],
    resumo:
      'Divórcio, pensão alimentícia e guarda dos filhos com clareza sobre documentos, prazos e o próximo passo.',
    headline: 'Família, com acompanhamento em cada etapa',
    apoio:
      'Quando o assunto é pensão, guarda ou divórcio, o caminho fica mais leve quando alguém organiza o que precisa ser feito.',
    resolve: [
      'Divórcio consensual ou litigioso',
      'Pensão alimentícia e revisão',
      'Guarda e convivência dos filhos',
      'Acordos e mediação familiar',
    ],
    etapas: [
      {
        titulo: 'Conte o caso',
        texto: 'No primeiro contato pelo WhatsApp você resume a situação e o que precisa resolver.',
      },
      {
        titulo: 'Documentos e caminho',
        texto: 'Fica claro quais documentos entram, o que é judicial ou cartório e o que acontece em cada etapa.',
      },
      {
        titulo: 'Acompanhamento',
        texto: 'Você acompanha prazos e andamentos com comunicação direta — sem surpresa de procedimento.',
      },
    ],
    mensagemWhatsapp:
      'Olá, Dr. Bernardo! Vi no site a área de Direito de Família e gostaria de entender o próximo passo no meu caso.',
  },
  {
    slug: 'inventario-e-sucessoes',
    rota: '/inventario-e-sucessoes/',
    nome: 'Inventário e Sucessões',
    aliases: ['Inventário', 'Inventário e Sucessões', 'Sucessões', 'inventario-e-sucessoes'],
    resumo:
      'Inventário judicial ou em cartório, organização de herdeiros e patrimônio com atenção a prazos e burocracia.',
    headline: 'Inventário sem perder o fio dos documentos',
    apoio:
      'Inventário junta família, prazo e patrimônio ao mesmo tempo. O trabalho é organizar herdeiros, bens e o caminho possível.',
    resolve: [
      'Inventário judicial e extrajudicial',
      'Planejamento sucessório',
      'Organização de herdeiros e documentos',
      'Acompanhamento em cartórios e órgãos',
    ],
    etapas: [
      {
        titulo: 'Mapa do caso',
        texto: 'Levantamos herdeiros, bens e se o caminho é cartório ou judicial.',
      },
      {
        titulo: 'Documentação',
        texto: 'Lista objetiva do que cada parte precisa reunir — menos ida e volta desnecessária.',
      },
      {
        titulo: 'Andamento',
        texto: 'Acompanhamento nos órgãos envolvidos, com atualização do que já avançou e o que falta.',
      },
    ],
    mensagemWhatsapp:
      'Olá, Dr. Bernardo! Vi no site a área de Inventário e Sucessões e gostaria de conversar sobre o meu caso.',
  },
  {
    slug: 'imoveis',
    rota: '/imoveis/',
    nome: 'Direito Imobiliário',
    aliases: ['Imóveis', 'Direito Imobiliário', 'Imobiliário', 'imoveis'],
    resumo:
      'Questões com imóvel e cobrança condominial com análise do caso e próximos passos bem definidos.',
    headline: 'Imóveis e condomínio com caminho definido',
    apoio:
      'Problema com imóvel ou cobrança condominial pede leitura do contrato, dos documentos e do que é possível cobrar ou regularizar.',
    resolve: [
      'Cobrança condominial',
      'Questões contratuais e de posse',
      'Regularização e documentos',
      'Orientação em conflitos imobiliários',
    ],
    etapas: [
      {
        titulo: 'Entenda o problema',
        texto: 'Você conta o que aconteceu com o imóvel, o condomínio ou o contrato.',
      },
      {
        titulo: 'Análise objetiva',
        texto: 'Avaliamos documentos, prazos e a via mais adequada (negociação, cobrança, ação).',
      },
      {
        titulo: 'Execução',
        texto: 'Seguimos com o plano combinado, com atualizações claras do andamento.',
      },
    ],
    mensagemWhatsapp:
      'Olá, Dr. Bernardo! Vi no site a área de Direito Imobiliário e gostaria de falar sobre o meu caso.',
  },
  {
    slug: 'nacionalidade-e-vistos',
    rota: '/nacionalidade-e-vistos/',
    nome: 'Nacionalidade e Vistos',
    aliases: [
      'Nacionalidade',
      'Nacionalidade e Vistos',
      'Vistos',
      'nacionalidade-e-vistos',
      'Portugal',
    ],
    resumo:
      'Nacionalidade portuguesa, italiana e espanhola, vistos e documentos em Portugal (NIF, NISS, passaporte).',
    headline: 'Nacionalidade, vistos e documentos com orientação digital',
    apoio:
      'Do pedido de nacionalidade ao visto ou NIF/NISS em Portugal — atendimento digital com acompanhamento das etapas.',
    resolve: [
      'Nacionalidade portuguesa, italiana e espanhola',
      'Transcrição de casamento, divórcio e óbito',
      'Vistos (trabalho, nômade digital, estudante, aposentado, investidor)',
      'NIF, NISS e passaporte em Portugal',
    ],
    etapas: [
      {
        titulo: 'Elegibilidade',
        texto: 'Conversamos sobre o seu histórico familiar ou o tipo de visto/documento desejado.',
      },
      {
        titulo: 'Checklist',
        texto: 'Lista dos documentos e do percurso (consulado, SEF/AIMA, cartórios, etc.).',
      },
      {
        titulo: 'Acompanhamento remoto',
        texto: 'Atendimento digital com atualização de prazos e próximos passos.',
      },
    ],
    mensagemWhatsapp:
      'Olá, Dr. Bernardo! Vi no site a área de Nacionalidade e Vistos e gostaria de saber o próximo passo no meu caso.',
  },
]

export function areaPorSlug(slug: string): AreaDef | undefined {
  return areas.find((a) => a.slug === slug)
}

export function areaPorPacoteNome(nome: string): AreaDef | undefined {
  const n = nome.trim().toLowerCase()
  return areas.find(
    (a) =>
      a.nome.toLowerCase() === n ||
      a.aliases.some((alias) => alias.toLowerCase() === n) ||
      a.slug === n,
  )
}
