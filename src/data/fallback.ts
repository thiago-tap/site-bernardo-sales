import type { Vitrine } from '../lib/vitrine'

/** Conteúdo seed (híbrido do site legado). Painel sobrescreve quando preenchido. */
export const fallback: Vitrine = {
  tenant: { slug: 'bernardo-sales', nome: 'Bernardo Sales' },
  identidade: {
    nome: 'Bernardo Sales',
    nomeDoSite: 'Bernardo Sales',
    primeiroNome: 'Bernardo',
    fotografo: 'Bernardo Sales',
    especialidade: 'Advogado de Família, Inventário e Nacionalidade',
    frase:
      'Advogado de família, inventário, imóveis, nacionalidade e vistos — com acompanhamento claro em cada etapa.',
    lema: 'Atendimento personalizado, carteira limitada e acompanhamento digital.',
    cidade: '',
    uf: '',
    descricao:
      'Bernardo Sales: advogado de família, inventário, imóveis, nacionalidade e vistos. Atendimento digital com clareza de documentos e prazos. Fale no WhatsApp.',
    tituloSeo: 'Bernardo Sales | Advogado de Família, Inventário e Nacionalidade',
  },
  analytics: { gaId: '', gtmId: '' },
  inicio: {
    especialidade: 'Advogado de Família | Inventário e Nacionalidade',
    frase:
      'Pensão, divórcio, guarda, inventário, imóveis, nacionalidade ou vistos — fale com quem vai cuidar do seu caso e saiba o próximo passo.',
  },
  sobre: {
    titulo: 'Quem sou',
    subtitulo: 'Bernardo Sales',
    resumo:
      'Atuo em direito de família, inventário e direito imobiliário, além de nacionalidade e vistos. Você acompanha documentos, prazos e o que acontece em cada etapa — com atendimento digital.',
    apresentacao:
      'Bernardo Sales atua em direito de família, com divórcio, pensão alimentícia e guarda dos filhos, além de inventário e direito imobiliário. Você acompanha documentos, prazos e o que acontece em cada etapa.\n\nTambém cuida de nacionalidade portuguesa, italiana e espanhola, transcrição de casamento, divórcio e óbito, e vistos de trabalho, nômade digital, estudante, aposentado e investidor. Ajuda ainda com NIF, NISS e passaporte em Portugal. O atendimento é digital.',
    estilo: 'Atendimento personalizado, carteira limitada e acompanhamento à distância.',
  },
  diferenciais: [
    {
      id: 'personalizado',
      titulo: 'Atendimento personalizado',
      texto: 'Análise de cada caso — sem resposta genérica de formulário.',
      ordem: 1,
    },
    {
      id: 'carteira',
      titulo: 'Carteira limitada',
      texto: 'Menos clientes por vez para dedicar tempo real ao seu processo.',
      ordem: 2,
    },
    {
      id: 'digital',
      titulo: 'Atendimento digital',
      texto: 'Acompanhamento à distância, com economia de deslocamento.',
      ordem: 3,
    },
    {
      id: 'clareza',
      titulo: 'Clareza de etapas',
      texto: 'Documentos, prazos e o que acontece em cada fase — explicados com objetividade.',
      ordem: 4,
    },
  ],
  comoFunciona: [
    {
      id: 'contato',
      titulo: 'Primeiro contato',
      texto: 'Você conta o caso pelo WhatsApp e alinhamos a urgência e o tipo de demanda.',
      detalhe: 'WhatsApp',
      ordem: 1,
    },
    {
      id: 'analise',
      titulo: 'Análise do caso',
      texto: 'Fica claro o caminho possível, os documentos e o que acontece em cada etapa.',
      detalhe: 'Orientação',
      ordem: 2,
    },
    {
      id: 'andamento',
      titulo: 'Acompanhamento',
      texto: 'Comunicação direta sobre prazos, petições e andamentos — sem caixa-preta.',
      detalhe: 'Digital',
      ordem: 3,
    },
  ],
  faq: [
    {
      id: 'digital',
      pergunta: 'O atendimento é presencial ou digital?',
      resposta:
        'O atendimento é digital, com acompanhamento à distância. No primeiro contato você conta o caso; depois alinhamos documentos, prazos e o próximo passo.',
      ordem: 1,
    },
    {
      id: 'familia',
      pergunta: 'Quais assuntos de família você atende?',
      resposta:
        'Divórcio, pensão alimentícia, guarda dos filhos e questões relacionadas, sempre com clareza sobre documentos e etapas.',
      ordem: 2,
    },
    {
      id: 'inventario',
      pergunta: 'Você faz inventário judicial e em cartório?',
      resposta:
        'Sim. Avaliamos se o caminho é judicial ou extrajudicial, organizamos herdeiros e documentos e acompanhamos os órgãos envolvidos.',
      ordem: 3,
    },
    {
      id: 'nacionalidade',
      pergunta: 'Trabalha com nacionalidade e vistos para Portugal?',
      resposta:
        'Sim — nacionalidade portuguesa, italiana e espanhola, vistos (trabalho, nômade digital, estudante, aposentado, investidor) e documentos como NIF, NISS e passaporte em Portugal.',
      ordem: 4,
    },
    {
      id: 'honorarios',
      pergunta: 'Como funcionam os honorários?',
      resposta:
        'Cada caso é analisado individualmente. No WhatsApp conversamos sobre o escopo e a forma de contratação — sem cobrança automática pelo site.',
      ordem: 5,
    },
  ],
  pacotes: [
    {
      id: 'familia',
      nome: 'Direito de Família',
      ordem: 1,
      preco: 0,
      sobConsulta: true,
      cobertura: 'Divórcio, pensão e guarda',
      chamada: 'Acompanhamento claro em cada etapa',
      mensagemWhatsapp:
        'Olá, Dr. Bernardo! Vi no site a área de Direito de Família e gostaria de entender o próximo passo no meu caso.',
      itens: [
        'Divórcio',
        'Pensão alimentícia',
        'Guarda dos filhos',
        'Orientação sobre documentos e prazos',
      ],
      destaque: true,
      selo: 'Família',
    },
    {
      id: 'inventario',
      nome: 'Inventário e Sucessões',
      ordem: 2,
      preco: 0,
      sobConsulta: true,
      cobertura: 'Judicial ou cartório',
      chamada: 'Organização de herdeiros, bens e prazos',
      mensagemWhatsapp:
        'Olá, Dr. Bernardo! Vi no site a área de Inventário e Sucessões e gostaria de conversar sobre o meu caso.',
      itens: [
        'Inventário judicial e extrajudicial',
        'Planejamento sucessório',
        'Acompanhamento em cartórios e órgãos',
      ],
      destaque: false,
      selo: 'Inventário',
    },
    {
      id: 'imoveis',
      nome: 'Direito Imobiliário',
      ordem: 3,
      preco: 0,
      sobConsulta: true,
      cobertura: 'Imóveis e condomínio',
      chamada: 'Do contrato à cobrança condominial',
      mensagemWhatsapp:
        'Olá, Dr. Bernardo! Vi no site a área de Direito Imobiliário e gostaria de falar sobre o meu caso.',
      itens: ['Cobrança condominial', 'Questões com imóvel', 'Análise documental'],
      destaque: false,
      selo: 'Imóveis',
    },
    {
      id: 'nacionalidade',
      nome: 'Nacionalidade e Vistos',
      ordem: 4,
      preco: 0,
      sobConsulta: true,
      cobertura: 'PT, IT, ES e documentos',
      chamada: 'Nacionalidade, vistos, NIF, NISS e passaporte',
      mensagemWhatsapp:
        'Olá, Dr. Bernardo! Vi no site a área de Nacionalidade e Vistos e gostaria de saber o próximo passo no meu caso.',
      itens: [
        'Nacionalidade portuguesa, italiana e espanhola',
        'Vistos (trabalho, nômade, estudante, aposentado, investidor)',
        'NIF, NISS e passaporte em Portugal',
        'Transcrição de casamento, divórcio e óbito',
      ],
      destaque: false,
      selo: 'Internacional',
    },
  ],
  depoimentos: [
    {
      id: 'leticia',
      casal: 'Letícia Leite',
      local: 'Fevereiro 2024',
      texto: 'Excelente advogado. Resolveu meu problema em pouco tempo. Parabéns!!!!',
      ordem: 1,
    },
    {
      id: 'raquel',
      casal: 'Raquel de Oliveira',
      local: 'Outubro 2023',
      texto:
        'Excelente advogado! Além de competente é prestativo, calmo e perceptivo aos detalhes.',
      ordem: 2,
    },
    {
      id: 'laerte',
      casal: 'Laerte Oliveira Santos',
      local: 'Outubro 2023',
      texto:
        'Em processo de inventário extrajudicial atuou com competência e maestria nos órgãos envolvidos. Ninguém merece a burocracia dos cartórios e nem as filas da SEFAZ.',
      ordem: 3,
    },
    {
      id: 'debora',
      casal: 'Débora Teles',
      local: 'Outubro 2023',
      texto:
        'O Dr. Bernardo Sales é um excelente profissional!! Ético, confiável e super competente!!',
      ordem: 4,
    },
    {
      id: 'paula',
      casal: 'Paula Vitória',
      local: 'Outubro 2023',
      texto:
        'Excelente advogado! Um profissional extremamente dedicado ao seu trabalho. Indico muito!',
      ordem: 5,
    },
    {
      id: 'esdras',
      casal: 'Esdras de Oliveira Santos',
      local: 'Outubro 2023',
      texto: 'Excelente profissional. Dedicado e absolutamente justo.',
      ordem: 6,
    },
  ],
  contato: {
    whatsapp: {
      numero: '5561984230409',
      mensagem:
        'Olá, Dr. Bernardo! Vi o site e gostaria de conversar sobre o meu caso.',
      exibicao: '(61) 98423-0409',
    },
  },
}
