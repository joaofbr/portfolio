import poupiInicio from '../assets/projects/poupi-inicio.png'
import poupiLancamento from '../assets/projects/poupi-lancamento-rapido.png'
import poupiCartoes from '../assets/projects/poupi-cartoes.png'
import ciclomedDashboard from '../assets/projects/ciclomed-dashboard.png'
import ciclomedPacientes from '../assets/projects/ciclomed-pacientes.png'
import ciclomedMedicamentos from '../assets/projects/ciclomed-medicamentos.png'
import siftBusca from '../assets/projects/sift-busca.png'
import siftVagas from '../assets/projects/sift-vagas.png'
import siftFontes from '../assets/projects/sift-fontes.png'
import avatar from '../assets/photos/avatar.jpg'
import aboutPhoto from '../assets/photos/joao-cristo-redentor.jpg'

export const profile = {
  name: 'João Pedro Francisco Batista Ramos',
  displayName: 'João Pedro Francisco',
  shortName: 'João Pedro',
  initials: 'JP',
  photo: avatar,
  email: 'joaopedrofbr1@gmail.com',
  whatsapp: '5524999203432',
  whatsappLabel: '(24) 99920-3432',
  city: 'Volta Redonda, RJ',
}

export const socials = [
  { id: 'github', label: 'GitHub', handle: 'joaofbr', href: 'https://github.com/joaofbr' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'in/joaofbr1', href: 'https://www.linkedin.com/in/joaofbr1/' },
  { id: 'instagram', label: 'Instagram', handle: 'fbr.joao', href: 'https://www.instagram.com/fbr.joao/' },
]

export const nav = [
  { to: '/', label: 'Início' },
  { to: '/projetos', label: 'Projetos' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/contato', label: 'Contato' },
]

export const home = {
  greeting: 'Olá, eu sou o João',
  headline: 'Do banco de dados à tela.',
  intro: [
    'Sou desenvolvedor full stack .NET no Sistema EGD, onde desenvolvo o ERP de instituições de ensino da API às telas. Fora do trabalho, construo ',
    { text: 'projetos próprios', to: '/projetos' },
    '. Estou procurando ',
    { text: 'vaga remota ou híbrida', to: '/contato' },
    '.',
  ],
}

export const projects = [
  {
    slug: 'poupi',
    title: 'Poupi',
    color: '#0e7a55',
    personal: true,
    summary: 'Controle financeiro pessoal e da família, com lançamento por texto livre.',
    context: 'Projeto pessoal · no ar, em beta fechado',
    description:
      'App de finanças para uma pessoa ou para a casa toda. Cada cadastro abre um espaço isolado; no modo família, os integrantes veem os mesmos lançamentos e dividem despesas entre si.',
    points: [
      'Lançamento por texto livre: “mercado 189,90 no nubank ontem” vira valor, categoria, data e cartão. O interpretador é feito só de regras, sem IA, e aprende a categoria com o histórico de 12 meses da própria família.',
      'Isolamento entre contas: o identificador da família sai sempre do token, nunca do corpo da requisição, e todo repositório filtra por ele. Pedir o ID de outra família devolve 404.',
      'Fatura de cartão: a compra guarda a data real e conta no mês da fatura. Parcelas se ancoram na data da compra, para duas não caírem na mesma fatura em fevereiro.',
      'API no Render e banco no Neon, nos planos grátis. Um Worker da Cloudflare mantém a API acordada das 6h à meia-noite, para caber nas 750 horas mensais.',
    ],
    tech: ['C#', '.NET 10', 'EF Core', 'PostgreSQL', 'JWT', 'React 19', 'TypeScript', 'Tailwind', 'TanStack Query'],
    links: [
      { label: 'Ver o site', href: 'https://poupi-site.pages.dev/' },
      { label: 'Código no GitHub', href: 'https://github.com/joaofbr/poupi' },
    ],
    note: 'As telas usam dados de demonstração.',
    gallery: [
      {
        src: poupiInicio,
        width: 1920,
        height: 1200,
        label: 'Início: totais do mês e gastos por categoria.',
        alt: 'Tela inicial do Poupi com o campo de lançamento rápido, receitas, despesas e saldo de novembro, gráfico de gastos por categoria e as últimas transações',
      },
      {
        src: poupiLancamento,
        width: 1920,
        height: 1200,
        label: 'Lançamento rápido: o texto vira um rascunho para conferir.',
        alt: 'Janela Confirmar lançamento do Poupi lendo a frase “mercado 189,90 no nubank ontem” como despesa de R$ 189,90 em Mercado, no cartão Nubank, fatura de dezembro',
      },
      {
        src: poupiCartoes,
        width: 1920,
        height: 1200,
        label: 'Cartões: fatura aberta e data de fechamento.',
        alt: 'Tela de cartões do Poupi com o cartão Nubank, a fatura de dezembro aberta e a regra de quais compras entram nela',
      },
    ],
  },
  {
    slug: 'ciclomed',
    title: 'CicloMed',
    color: '#1d4ed8',
    personal: true,
    summary: 'Avisa os pacientes antes de vencer o prazo de retirada do medicamento.',
    context: 'Projeto pessoal · front-end e API',
    description:
      'Acompanha quando cada paciente precisa voltar para retirar o medicamento e avisa antes do prazo. São dois repositórios: uma SPA em React e TypeScript e uma Web API em .NET 8.',
    points: [
      'Cada paciente tem o medicamento, a data da retirada atual e a próxima. Daí sai o status: em dia, aviso próximo ou atrasado.',
      'Aviso individual ou para todos os pacientes pendentes do dia, a partir do painel.',
      'Camadas de domínio, aplicação, infraestrutura e apresentação nos dois repositórios.',
      'Formulários com React Hook Form e Zod, dados com TanStack Query e o front em Docker, servido por nginx.',
    ],
    tech: ['C#', '.NET 8', 'React 19', 'TypeScript', 'Tailwind', 'TanStack Query', 'Docker'],
    links: [
      { label: 'Código do front-end', href: 'https://github.com/joaofbr/CicloMed' },
      { label: 'Código da API', href: 'https://github.com/joaofbr/CicloMed.API' },
    ],
    gallery: [
      {
        src: ciclomedDashboard,
        width: 1913,
        height: 862,
        label: 'Painel: avisos do dia e pendências.',
        alt: 'Painel do CicloMed com os totais de pacientes, avisos próximos, atrasados e notificações do dia, e um bloco para enviar avisos',
      },
      {
        src: ciclomedPacientes,
        width: 1917,
        height: 866,
        label: 'Pacientes: retiradas, prazos e status.',
        alt: 'Tela de pacientes do CicloMed, em tabela com medicamento, retirada atual, próxima retirada e status de cada paciente',
      },
      {
        src: ciclomedMedicamentos,
        width: 1917,
        height: 861,
        label: 'Medicamentos: catálogo e ciclos.',
        alt: 'Tela de medicamentos do CicloMed, listando nome, ciclo, descrição e situação de cada medicamento',
      },
    ],
  },
  {
    slug: 'sift',
    title: 'Sift',
    color: '#39414f',
    personal: true,
    summary: 'Busca vagas em vários portais e deixa à vista só as que importam.',
    context: 'Projeto pessoal · web e linha de comando',
    description:
      'Busca vagas em vários portais a partir das suas palavras-chave, ordena por relevância e funciona como uma caixa de entrada: só o que você decide fica salvo.',
    points: [
      'Coleta em paralelo em portais como LinkedIn, Gupy, Remotive, RemoteOK, Arbeitnow, Himalayas e We Work Remotely.',
      'Ranking por onde o termo aparece: título vale 3, tags valem 2, descrição vale 1. Termos de exclusão tiram as vagas fora do alvo.',
      'O banco guarda só as decisões (interesse, apliquei, descartada). O resto some entre uma busca e outra.',
      'Back-end em Python com uma única dependência de runtime, SQLite e quatro camadas. Dá para usar pela web, em React, ou pela linha de comando.',
    ],
    tech: ['Python', 'SQLite', 'React', 'TypeScript', 'Vite'],
    links: [{ label: 'Código no GitHub', href: 'https://github.com/joaofbr/sift' }],
    gallery: [
      {
        src: siftVagas,
        width: 1436,
        height: 856,
        label: 'Vagas: para decidir, interesse, apliquei e descartadas.',
        alt: 'Lista de vagas do Sift, com abas de triagem e botões para marcar interesse ou descartar',
      },
      {
        src: siftBusca,
        width: 1576,
        height: 858,
        label: 'Busca: palavras-chave, exclusões e localidade.',
        alt: 'Tela de busca do Sift, com campos de palavras-chave, termos a descartar e filtro de localidade',
      },
      {
        src: siftFontes,
        width: 1457,
        height: 861,
        label: 'Fontes: o que está ligado em cada busca.',
        alt: 'Tela de fontes do Sift, com as origens de vagas e o estado ligado ou desligado de cada uma',
      },
    ],
  },
  {
    slug: 'egd-portal-mobile',
    title: 'EGD Portal Mobile',
    color: '#8a3b16',
    personal: false,
    summary: 'O app do ERP da Sistema EGD para iOS e Android. Liderei a parte técnica e fiz o back-end.',
    context: 'Sistema EGD · código fechado',
    description:
      'Liderei a passagem do sistema legado da Sistema EGD para uma versão pensada para o celular e fiz todo o back-end em .NET que sustenta o app.',
    points: [
      'Endpoints de gestão acadêmica e do painel gerencial.',
      'Login com JWT e permissões por perfil de usuário.',
      'Notificações push pelo Firebase.',
      'Front-end em React empacotado com Capacitor, com pipeline de CI/CD para as lojas.',
    ],
    result:
      'Segundo os gestores, o tempo gasto com tarefas administrativas caiu entre 40% e 50%, agora com acesso de qualquer lugar.',
    tech: ['C#', '.NET', 'Web API', 'JWT', 'Firebase', 'React', 'Capacitor', 'CI/CD'],
    links: [],
    note: 'Projeto da Sistema EGD. O código e as telas não são públicos.',
    gallery: [],
  },
]

export const about = {
  title: 'Prazer, eu sou o João.',
  photo: {
    src: aboutPhoto,
    width: 696,
    height: 929,
    alt: 'João Pedro de camiseta branca e boné, com o Cristo Redentor ao fundo, no Rio de Janeiro',
  },
  intro: [
    'Sou desenvolvedor full stack em Volta Redonda, no Rio de Janeiro. Trabalho com C# e .NET desde 2023 e hoje cuido do sistema por inteiro: banco, API e telas.',
    'Comecei pelo front-end, no técnico do IFRJ. No primeiro estágio fui para o back-end, e hoje trabalho nos dois lados.',
  ],
  work: [
    [
      'Estou no Sistema EGD desde 2023. Desenvolvo o ERP usado por instituições de ensino, do banco às telas: APIs REST com Entity Framework e NHibernate, integrações com o Firebase e com APIs fiscais de NFS-e, rotinas no Azure, consultas no SQL Server e as telas em Razor.',
    ],
    [
      'Também migro partes do sistema legado para Web API e Blazor WebAssembly, tirando a regra de negócio das telas. E liderei a parte técnica do ',
      { text: 'EGD Portal Mobile', to: '/projetos/egd-portal-mobile' },
      ', o app do sistema para iOS e Android.',
    ],
  ],
  roles: [
    { title: 'Desenvolvedor de Software', when: 'fev 2024 – hoje' },
    { title: 'Estagiário de back-end', when: 'jul 2023 – fev 2024' },
  ],
  education: [
    { title: 'Licenciatura em Computação, IFRJ', when: '2022 – em andamento' },
    { title: 'Técnico em Informática, IFRJ', when: '2019 – 2022' },
  ],
  tools: [
    'No dia a dia: C#, .NET, ASP.NET MVC e Web API, Entity Framework, NHibernate, Dapper, SQL Server, Azure Functions, WebJobs e Azure DevOps. Nas telas: Razor, React, TypeScript e Blazor.',
    'Também uso PostgreSQL, Docker, Firebase, Python e o Claude Code, este no trabalho e nos projetos deste site.',
  ],
  outro: ['Quer conversar? ', { text: 'Meus contatos estão aqui', to: '/contato' }, '.'],
}

export const contact = {
  title: 'Fale comigo.',
  lead: 'Estou procurando vaga de desenvolvedor .NET, remota ou híbrida. Pode ser CLT ou PJ.',
}
