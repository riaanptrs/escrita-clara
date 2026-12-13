export const essay = {
  'pt-BR': {
    id: 'enem-essay-pt-br',
    level: 'Desenvolvimento',
    title: 'Redação do ENEM',
    objective: 'Defenda uma tese em um texto dissertativo-argumentativo e proponha uma intervenção coerente com o problema discutido.',
    audience: 'Leitor da redação em contexto de avaliação',
    purpose: 'Discutir um problema de interesse público em registro formal.',
    explanation: 'Delimite o tema, formule uma tese e desenvolva razões que a sustentem. Explique como cada exemplo contribui para a argumentação. Na proposta de intervenção, especifique ação, agente, meio de execução, finalidade e um detalhamento pertinente. Respeite os direitos humanos.',
    facts: 'Modelo e situações didáticas originais. Tema do modelo: desafios para ampliar a inclusão digital no acesso a serviços públicos.',
    model: `A digitalização dos serviços públicos pode poupar deslocamentos e reduzir filas. No entanto, quando o atendimento depende exclusivamente da internet, parte da população encontra obstáculos para exercer direitos. Ampliar o acesso exige enfrentar tanto a falta de conexão quanto a ausência de apoio para usar as plataformas.

Primeiro, oferecer um serviço na internet não garante que ele esteja ao alcance de todos. Uma pessoa que depende de dados móveis, por exemplo, pode ter dificuldade para enviar documentos grandes. Quando não existe um canal alternativo, essa limitação técnica pode impedir até mesmo o início de uma solicitação.

Além disso, ter conexão não basta quando o sistema exige etapas pouco familiares. Uma pessoa pode saber enviar mensagens pelo celular e ainda precisar de orientação para criar uma senha ou acompanhar um protocolo. Instruções acessíveis e atendimento humano ajudam a evitar que essas dificuldades interrompam o acesso.

Para reduzir essas barreiras, as prefeituras poderiam criar pontos de atendimento digital assistido em bibliotecas públicas, com computadores e profissionais treinados. Nesses locais, a equipe orientaria os usuários durante o preenchimento de formulários, sem guardar senhas, e indicaria alternativas presenciais para quem precisasse delas. Assim, seria possível ampliar o acesso aos serviços sem tornar a internet a única via de atendimento.`,
    question: 'Quais barreiras a tese apresenta?',
    options: ['Falta de conexão e de apoio para usar plataformas', 'Falta de bibliotecas e de transporte', 'Má qualidade dos formulários e excesso de senhas'],
    answer: 0,
    responses: ['Isso. Cada parágrafo de desenvolvimento explica uma dessas barreiras.', 'A biblioteca aparece como parte da intervenção. O transporte não é uma das barreiras da tese.', 'O exemplo da senha ajuda a explicar a falta de apoio. A tese também trata da conexão.'],
    hint: 'Releia a última frase do primeiro parágrafo.',
    craft: {
      question: 'Que função tem o trecho “sem guardar senhas” na proposta?',
      options: ['Indicar quem executa a ação', 'Detalhar um cuidado na execução que protege o usuário', 'Substituir a finalidade da proposta'],
      answer: 1,
      responses: ['O agente principal é a prefeitura. O trecho descreve um cuidado na execução.', 'Isso. O atendimento deve apoiar o uso do serviço e preservar a privacidade.', 'A finalidade aparece no fim: ampliar o acesso. O trecho explica como proteger quem é atendido.'],
      hint: 'Pergunte se o trecho nomeia o responsável, descreve a execução ou apresenta um resultado.',
    },
    worked: 'O segundo e o terceiro parágrafos explicam causas diferentes. A conclusão responde às duas com equipamentos e orientação. A ação é criar pontos de atendimento, as prefeituras são o agente e a biblioteca equipada é parte do meio. A orientação sem guardar senhas detalha a execução. A finalidade é ampliar o acesso.',
    plan: 'Escreva sua tese em uma frase. Planeje duas razões, um exemplo para cada uma e o vínculo entre os exemplos e a tese. Depois, esboce uma intervenção com agente, ação, meio, finalidade e detalhamento.',
    prompts: {
      teen: 'Tema: desafios para ampliar o acesso de jovens à leitura literária no Brasil. Situações hipotéticas: uma biblioteca fecha antes da saída da escola, e estudantes que leem pelo celular nem sempre têm acesso a livros digitais. Escreva um texto dissertativo-argumentativo em registro formal, com tese e proposta de intervenção que respeite os direitos humanos. Explique os exemplos que decidir usar.',
      adult: 'Tema: desafios para ampliar o acesso de trabalhadores à formação continuada no Brasil. Situações hipotéticas: cursos gratuitos coincidem com jornadas de trabalho, e algumas inscrições exigem conexão constante. Escreva um texto dissertativo-argumentativo em registro formal e proponha uma intervenção que respeite os direitos humanos.',
    },
    examples: {
      teen: 'Em vez de apenas citar o horário da biblioteca, explique que o fechamento antes da saída da escola impede o empréstimo por quem só pode comparecer depois das aulas.',
      adult: 'Em vez de apenas citar o horário dos cursos, explique como a coincidência com o expediente restringe a participação de pessoas que não podem sair mais cedo.',
    },
    feedback: 'Sublinhe a tese, verifique se os parágrafos a desenvolvem e confira se a intervenção enfrenta pelo menos uma das causas discutidas.',
    revision: 'Revise um vínculo entre tese, argumento ou intervenção. Explique o efeito da mudança.',
    checklist: [
      'C1 · Revisei a modalidade escrita formal da língua portuguesa.',
      'C2 · Atendi ao tema e ao tipo dissertativo-argumentativo e articulei conhecimento pertinente.',
      'C3 · Selecionei, organizei e interpretei informações para defender meu ponto de vista.',
      'C4 · Usei recursos de coesão que explicitam as relações da argumentação.',
      'C5 · Propus uma intervenção ligada à discussão, detalhada e respeitosa dos direitos humanos.',
    ],
    reference: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/orientacoes',
    referenceLabel: 'Orientações oficiais do Inep',
    extension: 'Inclua um segundo caminho de intervenção ou explique como avaliar se a primeira medida ampliou o acesso.',
    transfer: 'Tema: desafios para reduzir o desperdício de alimentos no Brasil. Situações hipotéticas: pequenos comércios descartam produtos próximos do vencimento e bancos de alimentos precisam de transporte adequado. Escreva um texto dissertativo-argumentativo em registro formal com proposta de intervenção que respeite os direitos humanos.',
  },
  en: {
    id: 'argumentative-essay-en',
    level: 'Development',
    title: 'Write an argumentative essay',
    objective: 'Defend a position with reasons, explain the evidence and respond to a credible objection.',
    audience: 'Readers weighing a public policy choice',
    purpose: 'Make a reasoned case for a limited trial.',
    explanation: 'State a position that a reader could reasonably dispute. Explain how each piece of evidence supports it. Address the strongest practical objection before drawing a conclusion.',
    facts: 'Original practice scenario. A town is considering timed car restrictions on a street near two schools. The facts in the model are fictional.',
    model: `Oak Street should trial a timed car restriction outside its two schools. A restriction during arrival and dismissal could make crossings easier to use while keeping the street open for the rest of the day.

The bus stops are a block away, and many pupils cross Oak Street on foot. At present, cars waiting to collect pupils sometimes block the crossing. Moving through traffic away during the busiest periods would give children and drivers a clearer view of each other.

Some families and school staff still need vehicle access, especially when walking a block is difficult. A trial should therefore provide an accessible drop-off area and allow essential access. If queues move to nearby streets, the council should adjust the plan before extending it.

A four-week trial would give the council a chance to observe crossings and collect feedback from families and neighbours. The council could then decide whether the change improves access without creating a worse problem elsewhere.`,
    question: 'What does the writer recommend?',
    options: ['A permanent ban on all cars', 'A timed trial with provisions for essential access', 'Moving the bus stops onto Oak Street'],
    answer: 1,
    responses: ['The recommendation is limited by time and allows essential access.', 'Yes. The time limit and exceptions are part of the position.', 'The bus stops are background evidence. The recommendation concerns car access.'],
    hint: 'Look for the action in the first sentence and its qualifications later.',
    craft: {
      question: 'Why does the writer discuss families who need vehicle access?',
      options: ['To respond to an objection and refine the proposed trial', 'To switch to a new policy unrelated to the thesis', 'To prove the trial has already succeeded'],
      answer: 0,
      responses: ['Yes. The objection leads to concrete safeguards for access.', 'The issue helps define the conditions under which the trial could work.', 'The trial is still a proposal. The writer recommends checking its effect.'],
      hint: 'Notice how “therefore” connects this difficulty to a change in the proposal.',
    },
    worked: 'The first paragraph states the position. The crossing example gives a mechanism for the benefit. The objection leads to an adapted proposal. The ending calls for evidence before a long-term decision.',
    plan: 'Write a thesis, two supporting reasons, and an example or observation for each. Note a credible objection and how it affects your conclusion.',
    prompts: {
      teen: 'Should your school trial a quiet study room after lunch? The library is used for meetings at that time, but a classroom is available twice a week. Write an essay supporting or opposing a trial. Consider who would supervise it.',
      adult: 'Should your town trial late opening at its community centre? Shift workers have asked for evening access, but only one room and one staff member are available. Write an essay supporting or opposing a trial and address a practical objection.',
    },
    examples: {
      teen: 'Connect the available classroom to a workable trial: start on the two days it is free and explain how supervision would be arranged.',
      adult: 'Explain how one room changes what the centre could offer instead of treating evening opening as an all-or-nothing decision.',
    },
    feedback: 'For each reason, ask what your evidence shows and why it makes your position more convincing.',
    revision: 'Strengthen one connection between evidence and your claim, or make your response to an objection more specific.',
    checklist: ['My thesis takes a clear position.', 'I explain how specific details support my reasons.', 'I address a credible objection and reach a conclusion supported by the argument.'],
    extension: 'Explain what new evidence would make you change your position.',
    transfer: 'Write an argumentative essay on whether a neighbourhood should trial a weekly tool library. There are donated tools and volunteer interest, but very little storage space. Give reasons, address an objection and draw a conclusion.',
  },
}

export const article = {
  'pt-BR': {
    id: 'opinion-article-pt-br',
    level: 'Desenvolvimento',
    title: 'Artigo de opinião para vestibulares',
    objective: 'Construa um ponto de vista para um público definido e defenda-o em um artigo de opinião.',
    audience: 'Leitores de um jornal de bairro',
    purpose: 'Intervir em um debate local com argumentos.',
    explanation: 'Leia o comando para identificar veículo, público e papel do autor. Apresente o assunto de modo que o leitor entenda por que ele está em debate. Sustente sua posição com razões e evidências e responda a uma objeção pertinente. O formato, o título e a identificação do autor devem seguir o enunciado de cada prova.',
    facts: 'Simulação original de gênero, sem vínculo com uma banca. O jornal do bairro pediu um artigo sobre a abertura da quadra escolar aos sábados. Os dados do modelo são fictícios.',
    model: `A quadra pode abrir, desde que o bairro combine as regras

A quadra da escola fica vazia aos sábados, enquanto famílias do bairro procuram um lugar para jogar. Abrir o portão por algumas horas seria um bom uso do espaço, desde que a escola e os moradores definam juntos como cuidar dele.

Uma abertura experimental atenderia quem hoje precisa sair do bairro para praticar esporte. A associação de moradores já reúne voluntários nas manhãs de sábado. Com um horário fixo e atividades simples, esse grupo poderia ajudar a organizar a chegada e a saída.

É justo perguntar quem responderia pela limpeza e pelo fechamento da quadra. A escola não deveria assumir essas tarefas sem apoio. Antes de abrir, a direção e a associação poderiam divulgar uma escala de responsáveis e prever a suspensão do uso se a escala não for cumprida.

Abrir a quadra por um mês, com regras públicas, daria ao bairro condições de avaliar o resultado. A melhor decisão virá da experiência de quem usa o espaço e de quem cuida dele.`,
    question: 'Qual posição o artigo defende?',
    options: ['Abrir a quadra sem definir responsáveis', 'Manter a quadra fechada por causa da limpeza', 'Testar a abertura com regras e responsabilidades definidas'],
    answer: 2,
    responses: ['As condições de uso fazem parte da posição do autor.', 'O artigo usa a limpeza como uma objeção a resolver, não como motivo para manter o fechamento.', 'Isso. A abertura é proposta como experiência condicionada a um acordo.'],
    hint: 'Compare a condição do título com o encaminhamento no último parágrafo.',
    craft: {
      question: 'Por que o artigo levanta a questão da limpeza e do fechamento?',
      options: ['Para incorporar uma preocupação dos leitores e propor uma resposta', 'Para mudar de assunto antes da conclusão', 'Para provar que a quadra já foi aberta'],
      answer: 0,
      responses: ['Isso. A objeção leva à proposta de dividir a responsabilidade e divulgar uma escala.', 'A limpeza e o fechamento afetam a viabilidade da abertura.', 'A abertura ainda é uma proposta. O texto discute como testá-la.'],
      hint: 'Veja qual medida aparece logo depois da pergunta sobre responsabilidades.',
    },
    worked: 'O título antecipa a condição da tese. A abertura apresenta um conflito reconhecível para o bairro. O texto explica o benefício, responde a uma objeção e termina com um encaminhamento para esse público.',
    plan: 'Defina seu papel e o leitor. Escreva sua posição, duas razões e um exemplo concreto. Anote uma objeção que o leitor faria e planeje a resposta. Pense em um título que antecipe seu ponto.',
    prompts: {
      teen: 'O jornal da escola abriu um debate sobre o uso das salas no intervalo. Como estudante, escreva um artigo de opinião sobre reservar uma sala para atividades tranquilas. O pátio é barulhento e a sala só tem vinte lugares. Dê um título, defenda sua posição e trate de uma preocupação de quem discorda. A publicação não pede assinatura.',
      adult: 'O jornal de bairro abriu um debate sobre transformar uma vaga de estacionamento em área de descanso. Escreva um artigo de opinião como morador. O ponto de ônibus próximo não tem assentos, e comerciantes usam a vaga para entregas pela manhã. Dê um título, defenda sua posição e responda a uma objeção. A publicação não pede assinatura.',
    },
    examples: {
      teen: 'Se você apoia a sala tranquila, explique como a escola poderia distribuir as vinte vagas sem excluir sempre as mesmas pessoas.',
      adult: 'Se você apoia a área de descanso, considere a entrega de mercadorias e explique o que mudaria nos horários ou no local de carga.',
    },
    feedback: 'Leia pensando no público indicado. Seu texto deixa clara a posição e explica por que as informações apresentadas importam para esse leitor?',
    revision: 'Revise o título, o argumento ou a resposta à objeção para tornar seu ponto de vista mais claro. Justifique a mudança.',
    checklist: ['O texto atende ao veículo, ao leitor e ao papel definidos no comando.', 'O título e a abertura apresentam o debate e minha posição.', 'Expliquei por que os detalhes sustentam minha posição e respondi a uma objeção.', 'O encerramento decorre do debate e segue as instruções do enunciado.'],
    extension: 'Adapte sua abertura para outro público e explique quais informações precisou apresentar primeiro.',
    transfer: 'O jornal do município pediu um artigo de opinião sobre testar uma feira noturna mensal na praça central. Há interesse de vendedores, mas moradores próximos se preocupam com ruído e limpeza. Dê um título, defenda sua posição e responda a uma preocupação dos leitores. A publicação não pede assinatura.',
  },
  en: {
    id: 'opinion-article-en',
    level: 'Development',
    title: 'Write an opinion article',
    objective: 'Write for a named publication and build a persuasive case for its readers.',
    audience: 'Readers of a neighbourhood newsletter',
    purpose: 'Contribute to a debate about a local service.',
    explanation: 'Choose a headline and opening that make the issue relevant to this audience. State your position, support it with specific details and acknowledge a concern readers may have.',
    facts: 'Original practice scenario. A neighbourhood newsletter invited views on adding an evening repair café. The details in the model are fictional.',
    model: `Give the repair café one evening a month

If you work on Saturday mornings, the neighbourhood repair café may as well be closed. One evening a month would let more residents bring in a broken lamp or loose chair leg and learn how to fix it.

The centre already has an evening caretaker on Wednesdays, and two repair volunteers are available after work. A short booking list could help those volunteers prepare the right tools and keep the queue manageable.

Some residents may worry that evening sessions would compete with Saturday ones. Start with a three-month trial that leaves the Saturday schedule in place. If the same volunteers end up working every session, the organisers can recruit more help or reduce the frequency.

An evening session is a modest change worth trying. If you have a repair in mind, tell the centre which weekday would make it possible for you to come.`,
    question: 'What change does the article advocate?',
    options: ['Closing the Saturday sessions', 'Offering an evening repair café on a trial basis', 'Replacing volunteers with the caretaker'],
    answer: 1,
    responses: ['It proposes keeping the Saturday schedule during the trial.', 'Yes. The recommendation is an additional session, initially on a trial basis.', 'The caretaker is mentioned as a resource. Volunteers would still handle repairs.'],
    hint: 'Read the headline and check how the third paragraph limits the proposal.',
    craft: {
      question: 'What does the opening sentence do for newsletter readers?',
      options: ['Explains how to repair a lamp', 'Shows why the current schedule excludes some residents', 'Claims that the café has already closed'],
      answer: 1,
      responses: ['The repair examples come later and illustrate who could benefit.', 'Yes. It connects the schedule to a situation readers may recognise.', 'The sentence describes how the schedule feels to people who cannot attend.'],
      hint: 'Consider whose point of view the words “If you work” bring into the discussion.',
    },
    worked: 'The opening connects the issue to a reader’s schedule. Specific staffing details make the trial plausible. The concern about volunteers shapes the trial, and the ending invites readers to act.',
    plan: 'Name the publication and its readers. Draft a headline and a position. List the strongest reason, a concrete detail, a likely objection and a response.',
    prompts: {
      teen: 'Write an opinion article for your school magazine about trialling a lunchtime swap shelf. Students have spare books and stationery, but the corridor has limited space. Write a headline, defend your position, and answer a concern your readers might raise.',
      adult: 'Write an opinion article for a neighbourhood newsletter on adding a weekend seed swap to the local market. Growers have offered seeds, but organisers have limited space. Write a headline, defend your position, and respond to a likely concern.',
    },
    examples: {
      teen: 'A detail about space can strengthen your position if you explain what students would be allowed to leave and who would keep the shelf clear.',
      adult: 'Explain how a small shared table could work, or use the space constraint to argue for a different venue.',
    },
    feedback: 'Read the opening and ending as a subscriber. Is the issue relevant to you, and does the opinion follow from the details in the article?',
    revision: 'Improve one sentence so your reasoning or position is easier for your intended readers to follow.',
    checklist: ['My headline and opening suit the publication and make the issue clear.', 'I state my position and explain how specific details support it.', 'I answer a concern my readers might have.', 'The ending follows from the case I made.'],
    extension: 'Write an alternative headline and opening for readers who are sceptical about your proposal.',
    transfer: 'Write an opinion article for a neighbourhood newsletter about keeping a community hall open for one free drop-in session each month. The hall has spare weekend slots, but set-up and cleaning take time. Give the article a headline and defend your position.',
  },
}
