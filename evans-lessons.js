function lesson(id, locale, content) {
  const [question, right, wrong, feedback, retry] = content.modelCheck
  const { brief, definition, structure, modelCheck, teenPrompt, adultPrompt, transfer, practice, example, ...writing } = content
  return {
    ...writing,
    id: `${id}-${locale.toLowerCase()}`,
    level: locale === 'en' ? 'Development' : 'Desenvolvimento',
    facts: brief,
    question,
    options: [right, wrong],
    answer: 0,
    responses: [feedback, retry],
    hint: content.hint,
    prompts: { teen: teenPrompt, adult: adultPrompt },
    examples: { teen: example, adult: example },
    transfer,
    genre: { definition, structure },
    practice,
  }
}

function exercise(scenario, question, right, wrong, feedback, retry, steps, sample) {
  return {
    scenario,
    controlled: [{ question, options: [wrong, right], answer: 1, responses: [retry, feedback] }],
    steps,
    sample,
  }
}

export const evansLessons = {
  'compare-views': {
    en: lesson('compare-views', 'en', {
      title: 'Discuss two views and give your opinion',
      objective: 'Explain both views fairly and defend a clear judgement.',
      audience: 'A reader weighing a policy decision',
      purpose: 'Compare two views before reaching a judgement.',
      brief: 'Original scenario. A town is deciding whether to spend a small transport budget on more frequent buses or cheaper tickets.',
      definition: 'A discussion essay compares views using reasons. When the prompt asks for your opinion, give a clear answer and use the discussion to justify it.',
      structure: [
        ['Introduction', 'Name both views and state your judgement.'],
        ['Body', 'Explain why supporters hold each view, then weigh the two with a relevant criterion.'],
        ['Conclusion', 'Give the judgement that follows from the comparison.'],
      ],
      explanation: 'Use the same question to weigh both views. In this model, the question is which change makes more journeys possible.',
      model: `Some residents want lower bus fares, while others want buses to run more often. Both plans could help, but I would prioritise frequency on routes that already end before many people finish work.

Lower fares make a real difference where useful services already exist. A resident who pays for ten journeys each week could save enough to travel more often. This option is therefore strongest on well-served but expensive routes.

Where buses stop too early, a cheaper ticket cannot make a journey possible. Adding a late departure would give some shift workers a realistic way home. I would therefore use the first round of funding to extend hours on those routes, then review fares where buses already run reliably.`,
      modelCheck: ['How does the writer decide between the two views?', 'By checking which barrier prevents people from making a trip.', 'By counting how many paragraphs discuss each view.', 'Yes. The judgement depends on the barrier on each route.', 'Paragraph length does not decide which option works. Look for the barrier the writer prioritises.'],
      hint: 'Compare the final sentence with the reasons in the two body paragraphs.',
      worked: 'The opening gives a position. Each side has a concrete benefit. The conclusion explains where each option helps and which one should come first.',
      plan: 'Write each view in a fair sentence. Add a reason and example for both. Choose a criterion and use it to explain your judgement.',
      teenPrompt: 'Some students want a longer lunch break. Others want a shorter lunch so classes end earlier. Discuss both views and give your opinion. Consider students who travel home by bus.',
      adultPrompt: 'Some staff want more remote days. Others want everyone in the office on the same days. Discuss both views and give your opinion. Consider both travel and collaboration.',
      example: 'Explain who benefits under each option and under what condition. Then use that difference to justify your priority.',
      feedback: 'Check that a supporter of either view would recognise the reasoning you give for it.',
      revision: 'Make your criterion or judgement more explicit and explain the effect.',
      checklist: ['I explained both views fairly.', 'My examples support the reasons I gave.', 'My judgement follows from the comparison.'],
      extension: 'Identify a condition that would change your judgement.',
      transfer: 'Some residents want a small park budget spent on lighting. Others want it spent on seating. Discuss both views and give your opinion, considering different patterns of park use.',
      practice: exercise('A college can add either early classes or evening classes. Early starts suit some parents; evening classes suit some full-time workers.',
        'Which sentence weighs the options using a shared criterion?', 'The better time is the one that opens access for students who currently cannot attend.', 'Evening classes are better because evenings come after afternoons.',
        'Yes. Participation is a criterion that applies to both options.', 'This fact does not explain who would gain access.',
        [
          ['Explain the first view', 'Explain why some parents prefer an early class.', 'Supporters of early classes argue that …'],
          ['Explain the other view', 'Explain why full-time workers may prefer evening classes.', 'Those who prefer evening classes point out that …'],
          ['Weigh both views', 'Name the access criterion and give a conditional judgement.', 'If the aim is to …, I would …'],
        ],
        'Early classes may suit parents who can attend after the school run. Evening classes could help workers who cannot leave during the day. If the latter group currently has fewer options, I would trial an evening class first.'),
    }),
    'pt-BR': lesson('compare-views', 'pt-BR', {
      title: 'Compare pontos de vista e defenda uma posição',
      objective: 'Apresente duas posições com equilíbrio e justifique a sua.',
      audience: 'Leitores que avaliam uma decisão local',
      purpose: 'Discutir alternativas e explicar qual deve ter prioridade.',
      brief: 'Situação fictícia. Um município pode usar a verba de mobilidade para ampliar horários ou reduzir a tarifa dos ônibus.',
      definition: 'Um texto que discute pontos de vista explica as razões de cada lado e, quando a tarefa pede, sustenta uma posição própria.',
      structure: [['Introdução', 'Apresente o debate e sua tese.'], ['Desenvolvimento', 'Explique os dois pontos de vista e compare-os com um critério.'], ['Conclusão', 'Indique a prioridade que decorre da comparação.']],
      explanation: 'Compare as duas medidas com a mesma pergunta: qual barreira impede o acesso ao transporte?',
      model: `Há quem defenda a redução da tarifa e quem prefira ampliar os horários dos ônibus. As duas medidas podem facilitar o acesso, mas a extensão dos horários deve ter prioridade nas linhas que encerram antes do fim do expediente.

A tarifa menor beneficia quem já dispõe de uma linha adequada, mas tem dificuldade para pagar várias viagens por semana. Nessas rotas, o desconto pode permitir deslocamentos que hoje pesam no orçamento.

Por outro lado, uma passagem mais barata não resolve a ausência de ônibus após o trabalho. Nas linhas com esse problema, um horário adicional abre uma possibilidade concreta de retorno. Por isso, o município deveria começar por essas linhas e avaliar a tarifa nas rotas onde já há oferta regular.`,
      modelCheck: ['Qual critério orienta a prioridade?', 'A barreira que impede o deslocamento em cada linha.', 'O número de frases sobre cada lado.', 'Isso. A medida depende do obstáculo observado.', 'A extensão dos parágrafos não determina qual medida resolve o problema.'],
      hint: 'Compare as situações discutidas nos dois últimos parágrafos.',
      worked: 'A abertura delimita a tese. O texto desenvolve uma razão de cada lado e explica em qual situação cada medida funciona melhor.',
      plan: 'Anote as duas posições, uma razão para cada uma e um critério comum. Use o critério para justificar sua tese.',
      teenPrompt: 'Discuta duas propostas para o horário da escola: ampliar o intervalo ou sair mais cedo. Considere quem depende de ônibus e defenda sua posição.',
      adultPrompt: 'Discuta duas propostas de uma equipe: ampliar os dias de trabalho remoto ou fixar dias de encontro presencial. Considere deslocamento e colaboração e defenda sua posição.',
      example: 'Explique quem se beneficia em cada cenário e use a diferença para justificar sua prioridade.',
      feedback: 'Confira se a defesa de sua posição considera as razões de quem discorda.',
      revision: 'Torne explícito o critério que sustenta sua conclusão.',
      checklist: ['Expliquei os dois lados com equilíbrio.', 'Relacionei os exemplos às razões.', 'Minha posição decorre da comparação.'],
      extension: 'Indique uma condição que faria você rever sua posição.',
      transfer: 'Discuta se a prefeitura deveria priorizar iluminação ou bancos em uma praça. Considere como públicos diferentes usam o local e defenda sua posição.',
      practice: exercise('Uma faculdade pode abrir turmas no início da manhã ou à noite. Alguns responsáveis por crianças preferem a manhã; trabalhadores em horário comercial preferem a noite.',
        'Qual frase aplica um critério que serve às duas opções?', 'O horário prioritário é aquele que amplia o acesso de quem hoje não pode frequentar as aulas.', 'O curso deveria ser à noite porque é depois da tarde.',
        'Isso. A participação é um critério que permite comparar os dois horários.', 'A ordem dos períodos no dia não mostra quem seria beneficiado.',
        [
          ['Explique a primeira posição', 'Diga por que alguns responsáveis preferem a manhã.', 'Quem prefere a manhã argumenta que …'],
          ['Explique a segunda posição', 'Diga por que trabalhadores podem preferir a noite.', 'Já quem trabalha em horário comercial …'],
          ['Compare e decida', 'Use o critério de acesso e defenda uma prioridade.', 'Se a prioridade for ampliar o acesso de …'],
        ],
        'A manhã pode atender quem leva as crianças à escola e fica livre em seguida. A noite favorece quem trabalha o dia todo. Se os trabalhadores tiverem menos alternativas, faz sentido testar uma turma à noite primeiro.'),
    }),
  },
  'problem-solutions': {
    en: lesson('problem-solutions', 'en', {
      title: 'Explain a problem and evaluate solutions',
      objective: 'Link each solution to a cause and evaluate its likely effect.',
      audience: 'A local committee making a decision',
      purpose: 'Recommend responses to a specific problem.',
      brief: 'Original scenario. Food waste at a community market rises on wet weekends, when fewer customers come.',
      definition: 'A problem–solution essay explains what causes a problem and how particular changes could reduce it. Weigh the conditions that make each solution workable.',
      structure: [['Introduction', 'Define the problem and state the approach.'], ['Body', 'Explain a cause, link a solution to it, and test feasibility.'], ['Conclusion', 'Prioritise a response and state the expected result.']],
      explanation: 'For each proposal, answer “Which cause does this address?” and “What has to be true for it to work?”',
      model: `The market produces extra food waste on wet weekends because sellers prepare for normal demand even when fewer people visit. A better response would combine advance orders with reliable collection for what remains.

Advance orders would show sellers part of the next day’s demand. Sellers could prepare fewer speculative portions, although the system should still allow customers to buy without booking.

Surplus would still occur. A planned collection could redirect suitable food, provided that a partner can collect it promptly and store it safely. The market should trial advance orders first and arrange collection for remaining eligible food. Comparing discarded portions before and during the trial would show whether the combination helps.`,
      modelCheck: ['Which solution works before the surplus is produced?', 'Advance ordering.', 'Collecting leftovers.', 'Yes. Orders help sellers estimate demand before preparing food.', 'Collection deals with surplus after it has been produced.'],
      hint: 'Find the action that changes the amount sellers prepare.',
      worked: 'The text diagnoses uncertain demand, then separates prevention from handling the remaining surplus. The closing proposes an order and an evaluation measure.',
      plan: 'Choose a cause, a solution, the condition it depends on, and an observable result. Repeat for the second solution.',
      teenPrompt: 'Students often leave lunchtime food uneaten. Some portions are too large; some students have little time to eat. Explain the causes and evaluate two possible solutions for the school.',
      adultPrompt: 'Your workplace discards unopened supplies after events. Some teams over-order and others do not know what is already available. Explain the causes and evaluate responses.',
      example: 'Explain why a shared stock list would change order sizes, and say who would keep it accurate.',
      feedback: 'A recommendation should explain how the change affects a cause and what could limit its effect.',
      revision: 'Add a missing cause-to-solution link or a condition that makes the action feasible.',
      checklist: ['I explained the causes.', 'My solutions address the causes I identified.', 'I explained a practical condition and how to judge the result.'],
      extension: 'Contrast a preventive measure with a response that acts after the problem occurs.',
      transfer: 'A library has many unclaimed room bookings, while other users cannot reserve space. Explain possible causes and compare a reminder system with a waiting list.',
      practice: exercise('Workshop participants miss sessions because reminder messages go out after the start time.',
        'Which intervention directly addresses the cause?', 'Send a reminder the day before each session.', 'Paint the workshop entrance.',
        'Yes. Earlier reminders reach people while they can still act.', 'Changing the entrance does not change when reminders arrive.',
        [['Link cause to effect', 'Explain why the current reminder fails.', 'Participants miss sessions because …'],
         ['Propose an action', 'Say who should do what and when.', 'The organiser could …'],
         ['Measure the result', 'Explain how to check whether it helped.', 'The change could be evaluated by …']],
        'Participants miss sessions because they receive reminders after the start. The organiser could send them the day before. The change could be evaluated by comparing missed bookings over two similar weeks.'),
    }),
    'pt-BR': lesson('problem-solutions', 'pt-BR', {
      title: 'Explique um problema e avalie soluções',
      objective: 'Relacione cada medida a uma causa e indique como avaliar seu efeito.',
      audience: 'Uma comissão responsável por uma decisão local',
      purpose: 'Defender soluções viáveis para um problema concreto.',
      brief: 'Situação fictícia. A feira descarta mais alimentos em dias de chuva, quando o público diminui.',
      definition: 'Um texto de problema e solução apresenta causas e avalia medidas. No ENEM, esse raciocínio ajuda a formular uma proposta de intervenção respeitosa dos direitos humanos e ligada à tese.',
      structure: [['Introdução', 'Delimite o problema e apresente o enfoque.'], ['Desenvolvimento', 'Explique as causas e relacione cada medida a uma delas.'], ['Conclusão', 'Indique agente, ação, meio, finalidade e um detalhe viável.']],
      explanation: 'Distinga ações que evitam o desperdício das que lidam com a sobra. Descreva o efeito esperado de cada uma.',
      model: `O descarte de alimentos na feira aumenta em dias de chuva porque a oferta é planejada para a procura habitual. Reduzir o problema exige antecipar a demanda e organizar o destino do excedente.

Encomendas feitas na véspera dariam aos feirantes uma indicação do volume de vendas. Assim, eles poderiam preparar uma quantidade menor para venda sem reserva, mantendo parte da oferta para quem chega sem encomenda.

Ainda haveria sobras. A administração da feira poderia firmar parceria com um banco de alimentos para recolher produtos adequados ao consumo, seguindo regras de transporte e armazenamento. A equipe registraria a quantidade descartada antes e durante o teste para avaliar se as duas medidas reduziram o desperdício.`,
      modelCheck: ['Qual medida atua antes que o excedente apareça?', 'As encomendas na véspera.', 'O recolhimento das sobras.', 'Isso. As encomendas ajudam a prever a procura antes do preparo.', 'O recolhimento atua quando a sobra já existe.'],
      hint: 'Procure o que pode mudar a quantidade preparada pelos feirantes.',
      worked: 'O desenvolvimento distingue prevenção e encaminhamento da sobra. A intervenção nomeia um responsável, um meio de execução e uma forma de acompanhar os resultados.',
      plan: 'Ligue cada causa a uma medida. Escolha um agente, um meio de execução, uma finalidade e um detalhe de acompanhamento.',
      teenPrompt: 'Na escola, parte da merenda sobra porque as porções são grandes e o intervalo é curto. Explique os obstáculos e proponha uma intervenção que respeite os direitos humanos.',
      adultPrompt: 'Um centro comunitário descarta materiais após eventos porque equipes fazem pedidos em excesso e desconhecem o estoque disponível. Explique as causas e proponha uma intervenção viável.',
      example: 'Explique como uma lista atualizada evita pedidos repetidos e identifique quem faria a atualização.',
      feedback: 'Confira se a intervenção enfrenta a causa que seu texto desenvolveu e se a proposta pode ser executada.',
      revision: 'Acrescente uma condição concreta para a execução ou explique melhor o efeito esperado.',
      checklist: ['Expliquei as causas com clareza.', 'A intervenção responde ao problema discutido.', 'Indiquei responsável, meio e forma de avaliar.'],
      extension: 'Compare uma medida de prevenção com outra que atua depois do problema.',
      transfer: 'Uma biblioteca tem reservas de sala que não são usadas, enquanto outras pessoas ficam sem horário. Explique as causas possíveis e compare lembretes e lista de espera.',
      practice: exercise('Participantes faltam à oficina porque o lembrete é enviado depois do início.',
        'Qual medida atua diretamente sobre a causa?', 'Enviar um lembrete na véspera.', 'Pintar a entrada do espaço.',
        'Isso. A mudança antecipa o aviso.', 'A pintura não altera o horário da mensagem.',
        [['Ligue causa e efeito', 'Explique por que o aviso atual não ajuda.', 'As faltas ocorrem porque …'],
         ['Indique uma medida', 'Diga quem pode agir e quando.', 'A organização poderia …'],
         ['Avalie o resultado', 'Escolha uma medida para acompanhar o efeito.', 'A equipe pode verificar o efeito comparando …']],
        'As faltas ocorrem porque o lembrete chega depois do início. A organização poderia enviá-lo na véspera. A equipe pode comparar o número de faltas em semanas com oferta semelhante.'),
    }),
  },
  'findings-report': {
    en: lesson('findings-report', 'en', {
      title: 'Write a findings report',
      objective: 'Report what the evidence shows, state its limits, and recommend a next step.',
      audience: 'A community centre manager', purpose: 'Evaluate a small trial using recorded observations.',
      brief: 'Fictional evidence. In a two-week trial, 18 visitors used a later opening slot. Twelve answered a feedback form and nine of those said daytime access was difficult.',
      definition: 'A findings report gives a decision-maker an accountable summary of what was measured, what was found, and what can reasonably be done next.',
      structure: [['Purpose and scope', 'Identify the decision and what was measured.'], ['Findings and limits', 'Report the results with their denominators and identify what remains unknown.'], ['Recommendation', 'Suggest a next step proportionate to the evidence.']],
      explanation: 'Distinguish an observation from an inference. Always name the group a number describes.',
      model: `Later opening trial: Findings

  Purpose
  This report evaluates whether a later slot could widen access to the centre. The trial ran for two weeks.

  Findings
  Eighteen visitors used the later slot. Of the twelve who returned a feedback form, nine said daytime access was difficult. This suggests that the slot helped some visitors who faced a scheduling barrier. The sample does not show how much demand there would be over a full term.

  Recommendation
  Continue for four more weeks and record repeat visits alongside first visits. Compare the total use with the staffing time before deciding on a permanent change.`,
      modelCheck: ['Which group does the figure nine describe?', 'People who answered the feedback form and reported a daytime barrier.', 'All visitors who definitely benefited.', 'Yes. Nine is a count from twelve responses, not eighteen visitors.', 'The results only show what the respondents reported.'],
      hint: 'Find the sentence that starts with “Of the twelve”.',
      worked: 'The purpose limits the question. The findings give the denominator and qualify the inference. The recommendation proposes a longer check rather than a permanent change.',
      plan: 'Separate the decision, measurements, findings, uncertainty, and next step.',
      teenPrompt: 'Report on a two-week school reading room trial. Twenty students visited; fourteen answered a form, and ten respondents wanted it to continue. Recommend an evidence-based next step to the school council.',
      adultPrompt: 'Report to a library manager on a two-week digital help trial. Sixteen people attended; twelve gave feedback, and eight respondents asked for evening appointments. State a limitation and recommend a next step.',
      example: 'Write “eight of the twelve respondents” before explaining what the result suggests.',
      feedback: 'Check that the figures describe the correct group and that your recommendation can be supported by the evidence.',
      revision: 'Replace an overclaim with a qualified finding and explain the difference.',
      checklist: ['I stated the purpose and scope.', 'I used correct groups and figures.', 'I acknowledged a limitation and proposed an appropriate next step.'],
      extension: 'Identify a second measure that would help the manager decide.',
      transfer: 'Report on a trial of a second bike rack. Eleven spaces were used on Friday; five of eight surveyed users said they had previously parked elsewhere. Advise the facilities team what to check next.',
      practice: exercise('A trial session had 20 attendees. Ten answered a survey; seven respondents wanted another session.',
        'Which sentence reports the result accurately?', 'Seven of ten respondents wanted another session.', 'Seventy per cent of all attendees wanted another session.',
        'Yes. The result refers to the ten respondents.', 'The survey did not capture everyone’s response.',
        [['State the finding', 'Give the number and group.', 'Of the ten respondents, …'],
         ['Name a limitation', 'Explain whose views you do not have.', 'We do not know whether …'],
         ['Recommend a next step', 'Suggest how to gather better evidence.', 'Before deciding, the team should …']],
        'Of the ten respondents, seven wanted another session. We do not know whether those who did not respond felt the same. Before deciding on a regular session, the team should ask all attendees for feedback at the end.'),
    }),
    'pt-BR': lesson('findings-report', 'pt-BR', {
      title: 'Escreva um relatório de resultados',
      objective: 'Apresente dados, indique seus limites e recomende um próximo passo.',
      audience: 'A coordenação de uma biblioteca', purpose: 'Avaliar um teste de horário ampliado.',
      brief: 'Dados fictícios. Dezoito pessoas usaram o novo horário em duas semanas. Doze responderam ao formulário e nove dessas pessoas tinham dificuldade de comparecer durante o dia.',
      definition: 'O relatório de resultados registra o que foi observado para orientar uma decisão. Distingue dados, interpretação e recomendação.',
      structure: [['Finalidade e alcance', 'Informe o que foi avaliado e durante quanto tempo.'], ['Resultados e limites', 'Relate os resultados com a base de comparação e o que não foi medido.'], ['Encaminhamento', 'Proponha uma ação que os dados sustentem.']],
      explanation: 'Diga de qual grupo vem cada dado e use uma formulação prudente ao interpretá-lo.',
      model: `Teste de horário ampliado: resultados

  Finalidade
  Este relatório avalia o atendimento após as 18h durante duas semanas.

  Resultados
  Dezoito pessoas usaram o horário extra. Das doze que responderam ao formulário, nove disseram ter dificuldade de comparecer durante o dia. As respostas sugerem que o novo horário ajudou parte do público. O período curto e a falta de resposta de seis visitantes limitam a avaliação.

  Encaminhamento
  Recomendo testar o horário por mais quatro semanas e registrar primeiras visitas e retornos. A coordenação poderá comparar a procura com o tempo de equipe necessário antes de decidir pela ampliação permanente.`,
      modelCheck: ['Quem faz parte do grupo de nove pessoas?', 'Respondentes que relataram dificuldade de comparecer de dia.', 'Todas as pessoas que usaram o horário extra.', 'Isso. Nove é um resultado entre doze respostas.', 'Dezoito usaram o horário, mas nem todas responderam.'],
      hint: 'Releia a expressão “Das doze”.',
      worked: 'O texto informa o período, indica a base do dado e propõe um teste adicional antes de uma decisão permanente.',
      plan: 'Liste finalidade, período, resultado com sua base, limitação e ação seguinte.',
      teenPrompt: 'Escreva ao grêmio sobre um teste de duas semanas na sala de leitura. Vinte estudantes compareceram; quatorze responderam ao formulário e dez disseram que voltariam. Recomende um próximo passo.',
      adultPrompt: 'Escreva à coordenação de uma biblioteca sobre um plantão digital. Dezesseis pessoas foram atendidas; doze deram retorno e oito dessas pessoas pediram atendimento noturno. Avalie o que o dado permite concluir.',
      example: 'Escreva “oito das doze pessoas que responderam” e mantenha claro o grupo citado.',
      feedback: 'Confira se cada resultado se refere ao grupo certo e se a recomendação cabe no alcance do teste.',
      revision: 'Troque uma conclusão ampla demais por uma inferência sustentada.',
      checklist: ['Indiquei finalidade e período.', 'Identifiquei o grupo a que cada número se refere.', 'Reconheci uma limitação e propus o próximo passo.'],
      extension: 'Indique outro dado que ajudaria na decisão.',
      transfer: 'Relate um teste de um novo bicicletário. Onze vagas foram usadas na sexta-feira; cinco entre oito respondentes disseram que antes estacionavam em outro local. Recomende o que observar antes de ampliar.',
      practice: exercise('Vinte pessoas participaram de uma aula experimental. Dez responderam à pesquisa; sete pediram outra aula.',
        'Qual frase informa o resultado com precisão?', 'Sete de dez respondentes pediram outra aula.', 'Setenta por cento de todos os participantes pediram outra aula.',
        'Isso. A proporção descreve quem respondeu.', 'Não temos a opinião de todos os participantes.',
        [['Informe o resultado', 'Apresente o dado e sua base.', 'Entre as dez pessoas que responderam, …'],
         ['Diga o que falta saber', 'Explique qual grupo ficou de fora.', 'Ainda não sabemos se …'],
         ['Recomende o próximo passo', 'Proponha uma forma de verificar a procura.', 'Antes de decidir, a equipe pode …']],
        'Entre as dez pessoas que responderam, sete pediram outra aula. Ainda não sabemos se quem não respondeu tem o mesmo interesse. Antes de decidir, a equipe pode recolher respostas ao final da próxima aula.'),
    }),
  },
  'application': {
    en: lesson('application', 'en', {
      title: 'Write an application email',
      objective: 'Match a role requirement to evidence of what you have done.',
      audience: 'A volunteer programme coordinator', purpose: 'Apply for a specific role and offer relevant evidence.',
      brief: 'Fictional opening. A library seeks a Saturday volunteer to welcome visitors and help them find activities.',
      definition: 'An application email identifies the role and makes a concise case for your suitability through evidence relevant to that role.',
      structure: [['Opening', 'Name the position and explain why you are writing.'], ['Evidence', 'Connect a requirement to a specific responsibility or achievement.'], ['Closing', 'Confirm availability or a next step and thank the reader.']],
      explanation: 'Choose an example that demonstrates the skill named in the role.',
      model: `Subject: Application for Saturday library volunteer

  Dear Volunteer Coordinator,

  I am applying for the Saturday welcome desk role. Last term I helped at our community centre’s open day, where I greeted visitors and directed them to workshops using the event timetable. This taught me to give clear directions and check information before answering questions.

  I am available on Saturday mornings and can attend the next induction. Thank you for considering my application.

  Kind regards,
  Sam Ellis`,
      modelCheck: ['What evidence supports Sam’s suitability?', 'Greeting and directing visitors at an open day.', 'Being available on Saturdays, by itself.', 'Yes. It shows the skills the role asks for.', 'Availability is relevant, but the example shows how Sam has done similar work.'],
      hint: 'Look at what Sam did at the open day.',
      worked: 'The first sentence names the role. A specific responsibility shows two matching skills. The closing confirms availability.',
      plan: 'List the role, two requirements, one example that proves a match, and your availability.',
      teenPrompt: 'Apply to help at a school welcome desk. The team needs people who can answer questions and organise room lists. Use a real or fictional example.',
      adultPrompt: 'Apply to help run a community event. The role involves checking bookings and directing visitors. Give relevant evidence and your availability.',
      example: 'Name the situation, what you did, and how it matches the role.',
      feedback: 'Can the reader connect your example to a requirement in the role?',
      revision: 'Replace a general claim about yourself with one concrete example.',
      checklist: ['I named the role.', 'I matched a requirement to evidence.', 'I confirmed a useful next step.'],
      extension: 'Adapt your evidence to a role that prioritises working with a team.',
      transfer: 'Apply to support a Saturday repair event. Volunteers must check arrivals and explain where participants should wait. Include an example and availability.',
      practice: exercise('A gallery wants a volunteer who can explain a route to visitors. You directed guests at a school exhibition.',
        'Which sentence gives the stronger evidence?', 'At a school exhibition, I used the floor plan to direct guests to displays.', 'I am a very good communicator.',
        'Yes. It gives a concrete example of the requested skill.', 'This is a claim. The reader needs an example that shows it.',
        [['Open with the role', 'Name the opportunity.', 'I am applying for …'],
         ['Give evidence', 'Name your relevant responsibility.', 'At the school exhibition, I …'],
         ['Explain the match', 'Connect the example to the new role.', 'That experience would help me …']],
        'I am applying for the gallery welcome role. At the school exhibition, I used the floor plan to direct guests to displays. That experience would help me explain the gallery route clearly.'),
    }),
    'pt-BR': lesson('application', 'pt-BR', {
      title: 'Escreva um e-mail de candidatura',
      objective: 'Relacione um requisito da oportunidade a uma experiência concreta.',
      audience: 'A coordenação de um programa de voluntariado', purpose: 'Candidatar-se a uma função e demonstrar adequação.',
      brief: 'Vaga fictícia. Uma biblioteca busca uma pessoa para recepcionar visitantes e indicar atividades aos sábados.',
      definition: 'Um e-mail de candidatura identifica a vaga e mostra, com evidências relevantes, por que a pessoa pode contribuir.',
      structure: [['Abertura', 'Identifique a vaga e declare o interesse.'], ['Experiência pertinente', 'Relacione um requisito a algo que você fez.'], ['Encerramento', 'Informe disponibilidade ou encaminhamento e agradeça.']],
      explanation: 'Mostre a habilidade com um exemplo de ação que você realizou.',
      model: `Assunto: Candidatura ao voluntariado de sábado

  Prezada coordenação,

  Gostaria de me candidatar à recepção de visitantes aos sábados. Na última feira cultural do bairro, conferi a programação na entrada e orientei visitantes sobre salas e horários. Essa experiência me ajudou a transmitir instruções claras e a confirmar informações antes de responder.

  Tenho disponibilidade nas manhãs de sábado e posso participar do próximo encontro de formação. Agradeço pela atenção.

  Atenciosamente,
  Rafaela Cruz`,
      modelCheck: ['Qual exemplo demonstra uma habilidade pedida pela vaga?', 'Conferir a programação e orientar visitantes na feira.', 'Ter disponibilidade aos sábados, por si só.', 'Isso. A experiência mostra a habilidade de orientar o público.', 'A disponibilidade é importante, mas não demonstra a habilidade.'],
      hint: 'Veja as ações realizadas na feira cultural.',
      worked: 'O primeiro parágrafo identifica a oportunidade e explica como uma experiência se relaciona com a função. O último indica disponibilidade.',
      plan: 'Anote a vaga, um requisito, o que você fez em situação parecida e sua disponibilidade.',
      teenPrompt: 'Candidate-se à recepção de uma mostra escolar. A equipe precisa de ajuda com listas e orientações aos visitantes. Dê um exemplo real ou fictício.',
      adultPrompt: 'Candidate-se a uma função de apoio em um evento comunitário. A vaga exige conferência de inscrições e orientação ao público. Dê uma evidência e informe sua disponibilidade.',
      example: 'Explique a situação, o que você fez e como isso se relaciona ao requisito.',
      feedback: 'Quem lê consegue relacionar a experiência descrita a uma exigência da vaga?',
      revision: 'Substitua uma afirmação vaga por evidência concreta.',
      checklist: ['Identifiquei a vaga.', 'Relacionei um requisito a uma experiência.', 'Indiquei disponibilidade ou próximo passo.'],
      extension: 'Adapte o exemplo para uma vaga que prioriza trabalho em equipe.',
      transfer: 'Candidate-se ao apoio de uma oficina de reparos aos sábados. É preciso conferir chegadas e indicar onde aguardar. Dê um exemplo pertinente e informe sua disponibilidade.',
      practice: exercise('Um museu precisa de alguém que oriente grupos. Você apresentou o roteiro de uma mostra escolar aos visitantes.',
        'Qual frase demonstra melhor a habilidade?', 'Na mostra da escola, usei o roteiro para orientar os grupos até as salas.', 'Sou muito comunicativo.',
        'Isso. A frase descreve uma ação ligada à função.', 'É uma afirmação geral. Mostre uma situação em que você orientou pessoas.',
        [['Identifique a vaga', 'Diga por que você está escrevendo.', 'Gostaria de me candidatar a …'],
         ['Dê uma evidência', 'Descreva sua ação na mostra.', 'Na mostra da escola, eu …'],
         ['Relacione a experiência à função', 'Explique como ela ajudaria no museu.', 'Essa experiência me ajuda a …']],
        'Gostaria de me candidatar ao apoio à visitação. Na mostra da escola, usei o roteiro para orientar os grupos até as salas. Essa experiência me ajuda a explicar percursos a pessoas que ainda não conhecem o espaço.'),
    }),
  },
  'service-update': {
    en: lesson('service-update', 'en', {
      title: 'Write a service update and apology',
      objective: 'Tell affected readers what changed, acknowledge the inconvenience, and explain their options.',
      audience: 'People booked for a community workshop', purpose: 'Give an urgent, actionable update.',
      brief: 'Fictional scenario. A heating fault has closed a training room. The session will go ahead online at the original time.',
      definition: 'A service update tells a specific audience about a change and what to do next. An apology can acknowledge the impact and accompany a practical remedy.',
      structure: [['Headline or subject', 'Name the event and the change.'], ['Change and impact', 'Lead with what people need to know and briefly explain the reason.'], ['Actions and support', 'Give precise instructions, alternatives, and a contact route if needed.']],
      explanation: 'Put the new arrangements before background details. An apology should recognise the effect on the reader.',
      model: `Subject: Thursday’s repair workshop will move online

  Thursday’s repair workshop will start online at 6 p.m. The centre’s training room is closed because of a heating fault. We are sorry for the change, especially if you had already arranged to travel.

  Use the joining link in your updated booking email. If you cannot join online, reply by Wednesday at 5 p.m. and we will offer you a place at the next in-person session.`,
      modelCheck: ['What should readers do if they cannot join online?', 'Reply by Wednesday at 5 p.m. to arrange a later in-person session.', 'Travel to the original room at 6 p.m.', 'Yes. The message gives an alternative and a deadline.', 'The original room is closed. Find the alternative in the final sentence.'],
      hint: 'Read the instruction beginning with “If”.',
      worked: 'The subject and first sentence announce the change. The next lines give a reason, recognise the inconvenience, and help readers choose what to do.',
      plan: 'Record the change, what will stay the same, the impact, the action and the fallback.',
      teenPrompt: 'Notify a school club that Wednesday’s rehearsal has moved to the library at the same time. The hall is closed for maintenance. Members should enter by the side door and message the organiser if they cannot attend.',
      adultPrompt: 'Notify customers that Friday’s equipment collection will use the rear entrance at the usual time. The front entrance is being repaired. Give a contact option for customers who need step-free access.',
      example: 'Put the new location in the first line and explain what anyone who cannot use it should do.',
      feedback: 'Check whether a reader skimming the first two lines knows what has changed and whether they can take the next step.',
      revision: 'Move a crucial instruction earlier or make an option more specific.',
      checklist: ['I led with the change.', 'I acknowledged the impact appropriately.', 'I gave specific instructions and a suitable alternative.'],
      extension: 'Adapt your update to a two-sentence text message while preserving the key instructions.',
      transfer: 'Write a service update for people signed up for a park tour. The north gate is closed; the tour starts at the south gate at the same time. Give an option for people who cannot reach the new meeting point.',
      practice: exercise('A public talk will move from Room 4 to Room 7 at 7 p.m. The original room is closed.',
        'Which opening gives readers the essential change?', 'Tonight’s talk will start at 7 p.m. in Room 7.', 'We have been organising this event for a long time.',
        'Yes. The reader can immediately find the new room and time.', 'This delays the information the reader needs.',
        [['Announce the change', 'Give the new room and unchanged time.', 'Tonight’s talk will …'],
         ['Acknowledge the inconvenience', 'Briefly explain the change and recognise its effect.', 'We are sorry for …'],
         ['Give a next step', 'Provide directions or a contact option.', 'If you need help finding …']],
        'Tonight’s talk will start at 7 p.m. in Room 7. We are sorry for the change; Room 4 is closed. If you need directions, ask at the main desk.'),
    }),
    'pt-BR': lesson('service-update', 'pt-BR', {
      title: 'Escreva um aviso de mudança e pedido de desculpas',
      objective: 'Informe a mudança, reconheça o transtorno e indique alternativas.',
      audience: 'Pessoas inscritas em uma oficina comunitária', purpose: 'Comunicar uma alteração e orientar o público.',
      brief: 'Situação fictícia. Um vazamento interditou uma sala. A oficina será on-line no horário original.',
      definition: 'Um aviso de mudança informa um público específico e orienta a próxima ação. O pedido de desculpas reconhece o impacto e pode vir acompanhado de uma alternativa.',
      structure: [['Assunto', 'Identifique a atividade e a mudança.'], ['Informação principal', 'Diga o que mudou e explique brevemente o motivo.'], ['Orientações e alternativas', 'Indique como participar ou pedir ajuda.']],
      explanation: 'Comece pela informação que afeta a decisão de quem lê. Reconheça o transtorno sem alongar a explicação.',
      model: `Assunto: Oficina de quinta passa a ser on-line

  A oficina de reparos de quinta-feira começará às 18h pela internet. Um vazamento interditou a sala do centro comunitário. Pedimos desculpas pela mudança, especialmente a quem já havia organizado o deslocamento.

  O link está na nova confirmação de inscrição. Quem não puder acompanhar on-line pode responder a este e-mail até quarta, às 17h, para reservar vaga na próxima turma presencial.`,
      modelCheck: ['O que pode fazer quem não tem como acompanhar on-line?', 'Responder até quarta às 17h e marcar a próxima turma presencial.', 'Ir à sala original às 18h.', 'Isso. O aviso apresenta uma alternativa e seu prazo.', 'A sala está interditada. A alternativa aparece no último período.'],
      hint: 'Leia o trecho que começa com “Quem não puder”.',
      worked: 'A abertura informa formato e horário. A explicação reconhece o transtorno. O encerramento orienta quem vai participar e quem precisa de alternativa.',
      plan: 'Anote mudança, horário, motivo, impacto, orientação e forma de pedir ajuda.',
      teenPrompt: 'Avise ao grupo de teatro que o ensaio de quarta mudou para a biblioteca, no mesmo horário, porque o auditório está em manutenção. Oriente a entrada pela porta lateral e diga como avisar sobre faltas.',
      adultPrompt: 'Avise os clientes que a retirada de equipamentos de sexta será pela entrada dos fundos, no mesmo horário. A entrada da frente está em reparo. Indique quem pode orientar quem precisa de acesso sem degraus.',
      example: 'Coloque o novo local na primeira frase e explique como buscar uma alternativa.',
      feedback: 'Confira se o leitor encontra a mudança e a orientação sem precisar reler o aviso.',
      revision: 'Antecipe uma instrução importante ou torne a alternativa mais clara.',
      checklist: ['Informei a mudança logo no início.', 'Reconheci o impacto para quem lê.', 'Informei como agir ou pedir ajuda.'],
      extension: 'Adapte o aviso para uma mensagem de celular de duas frases.',
      transfer: 'Avise a quem se inscreveu em uma visita ao parque que o portão norte está fechado. A saída será do portão sul no mesmo horário. Dê uma alternativa para quem não consegue ir ao novo local.',
      practice: exercise('A palestra das 19h saiu da sala 4 e será na sala 7, pois a primeira está interditada.',
        'Qual abertura informa o que o público precisa saber primeiro?', 'A palestra de hoje começa às 19h na sala 7.', 'A equipe vem organizando o evento há bastante tempo.',
        'Isso. O novo local e o horário estão claros.', 'A frase não orienta quem está a caminho.',
        [['Informe a mudança', 'Dê o novo local e o horário.', 'A palestra de hoje …'],
         ['Reconheça o transtorno', 'Informe o motivo de forma breve.', 'Pedimos desculpas pela mudança; …'],
         ['Indique onde buscar ajuda', 'Dê um ponto de referência ou contato.', 'Se precisar de orientação, …']],
        'A palestra de hoje começa às 19h na sala 7. Pedimos desculpas pela mudança; a sala 4 está interditada. Se precisar de orientação, procure a recepção.'),
    }),
  },
  'incident-account': {
    en: lesson('incident-account', 'en', {
      title: 'Write a factual incident account',
      objective: 'Describe a place or object clearly and put verified events in order.',
      audience: 'A facilities coordinator', purpose: 'Document what happened so another person can respond.',
      brief: 'Fictional scenario. A volunteer reports a leak in a craft room. No one was injured.',
      definition: 'An incident account is a factual narrative for a reader who needs to understand an event. Use precise descriptions and clearly distinguish observations from possible causes.',
      structure: [['Setting', 'Identify time, location and what was involved.'], ['Sequence', 'Report what you saw and what you did in order.'], ['Current status', 'Explain what remains unresolved and what the reader can check.']],
      explanation: 'Give enough detail for a reader to locate the problem and act. Avoid identifying a cause you did not observe.',
      model: `At 9:20 on Friday, I found a wet patch beside the north wall of the craft room. Water was dripping from a ceiling tile above the storage shelves. I did not see where the water first entered.

  I moved the unused materials to the dry workbench, closed the room and phoned reception at 9:25. No one was inside at the time. The room is still closed. Please check the tile above the shelves before reopening it.`,
      modelCheck: ['Which sentence identifies an observation?', 'Water was dripping from a ceiling tile above the shelves.', 'A pipe must have broken.', 'Yes. The writer directly observed the drip and its location.', 'This is a possible explanation, but the writer did not establish it.'],
      hint: 'Choose something someone could have seen at the time.',
      worked: 'The account fixes the time and location, reports actions in sequence, and leaves the cause open for inspection.',
      plan: 'List time and place, observations, actions in order, and what still needs attention.',
      teenPrompt: 'Write to a school caretaker. At 8:45 you noticed that the handle on the science-room door had come loose. You told the teacher, who redirected the class. Describe what you saw and what needs checking.',
      adultPrompt: 'Write to a facilities coordinator. At 10:15 you saw that a wheeled display had moved into the corridor. You moved it away from the exit and reported it to reception. Describe the object and the sequence without guessing why it moved.',
      example: 'State where and when you noticed the problem, then give the actions you took in order.',
      feedback: 'Can a reader locate the issue and separate what you observed from what you infer?',
      revision: 'Replace one unsupported claim or clarify the order of two events.',
      checklist: ['I gave a specific time and place.', 'I described verified events in order.', 'I stated the current position and next check.'],
      extension: 'Add a one-sentence summary for the subject line without overstating the cause.',
      transfer: 'Write a handover account about a projector that switched off at 2:10 in Room 3. You checked the plug, used another device, and told reception. State what still needs checking.',
      practice: exercise('At 3 p.m. you saw a loose sign at the east gate. You set it aside and notified reception. You did not see how it loosened.',
        'Which opening sticks to the evidence?', 'At 3 p.m. I saw the sign hanging from one bracket at the east gate.', 'Someone must have pulled the sign loose.',
        'Yes. It gives time, location and an observation.', 'This adds an unverified cause.',
        [['Locate the event', 'Give the time and location.', 'At 3 p.m., at …'],
         ['Describe the action', 'Put the two actions in order.', 'I first …, then …'],
         ['State the next check', 'Say what needs inspection.', 'Before replacing the sign, …']],
        'At 3 p.m., I saw the loose sign at the east gate. I first set it aside, then notified reception. Before replacing the sign, someone should inspect the bracket.'),
    }),
    'pt-BR': lesson('incident-account', 'pt-BR', {
      title: 'Escreva um relato de ocorrência',
      objective: 'Descreva local e objetos com precisão e organize fatos em ordem cronológica.',
      audience: 'A coordenação de manutenção', purpose: 'Registrar uma ocorrência para orientar a inspeção.',
      brief: 'Situação fictícia. Uma voluntária relata um vazamento em uma sala de artes. Ninguém se feriu.',
      definition: 'O relato de ocorrência registra fatos e ações para que outra pessoa entenda o que aconteceu e saiba como agir. Separe observação de hipótese.',
      structure: [['Situação inicial', 'Indique tempo, local e elementos envolvidos.'], ['Sequência', 'Relate o que viu e as ações na ordem em que ocorreram.'], ['Situação atual', 'Registre a pendência e indique a próxima verificação.']],
      explanation: 'Descreva o suficiente para que o leitor encontre o problema. Evite atribuir uma causa sem evidência.',
      model: `Às 9h20 de sexta-feira, encontrei uma área molhada junto à parede norte da sala de artes. Havia água pingando de uma placa do teto acima das prateleiras. Não vi de onde a água vinha antes de chegar à placa.

  Transferi os materiais para a bancada seca, fechei a sala e avisei a portaria às 9h25. Ninguém estava na sala. Ela continua fechada. Solicito que a equipe inspecione a placa acima das prateleiras antes da reabertura.`,
      modelCheck: ['Qual frase registra uma observação?', 'Havia água pingando de uma placa acima das prateleiras.', 'Um cano deve ter estourado.', 'Isso. O relato informa o que foi visto e onde.', 'A frase apresenta uma hipótese sem comprovação.'],
      hint: 'Escolha o que a pessoa poderia ter visto diretamente.',
      worked: 'O relato localiza a água, apresenta as ações em sequência e pede inspeção sem presumir a causa.',
      plan: 'Anote horário, local, fato observado, ações em sequência e pendência.',
      teenPrompt: 'Escreva à manutenção da escola. Às 8h45, você notou a maçaneta da sala de ciências solta. Avisou a professora, que orientou a turma a usar outra sala. Relate os fatos e indique o que precisa ser verificado.',
      adultPrompt: 'Escreva à manutenção. Às 10h15, viu um expositor com rodas no corredor, perto da saída. Você o afastou e avisou a portaria. Descreva o objeto e os fatos sem presumir por que se deslocou.',
      example: 'Nomeie o objeto e sua posição para que a equipe consiga encontrá-lo.',
      feedback: 'A equipe consegue localizar a ocorrência e distinguir fatos de hipóteses?',
      revision: 'Retire uma conclusão sem evidência ou esclareça a ordem dos fatos.',
      checklist: ['Informei tempo e local.', 'Organizei os fatos em ordem.', 'Registrei a pendência e a próxima verificação.'],
      extension: 'Escreva um assunto de e-mail que resuma o relato sem sugerir causa desconhecida.',
      transfer: 'Registre a falha de um projetor às 14h10 na sala 3. Você conferiu a tomada, usou outro aparelho e avisou a portaria. Indique o que continua pendente.',
      practice: exercise('Às 15h, você viu uma placa solta no portão leste. Retirou a placa e avisou a portaria. Você não viu como ela se soltou.',
        'Qual abertura se limita ao que foi observado?', 'Às 15h, vi a placa pendurada por um único suporte no portão leste.', 'Alguém deve ter puxado a placa.',
        'Isso. A frase informa tempo, local e observação.', 'A frase atribui uma causa que você não viu.',
        [['Localize a ocorrência', 'Indique hora e local.', 'Às 15h, no …'],
         ['Organize as ações', 'Diga o que fez primeiro e depois.', 'Primeiro …, depois …'],
         ['Indique a pendência', 'Diga o que precisa de verificação.', 'Antes de recolocar a placa, …']],
        'Às 15h, vi a placa solta no portão leste. Primeiro retirei a placa; depois, avisei a portaria. Antes de recolocá-la, é preciso verificar o suporte.'),
    }),
  }
}

export { lesson as createWorkshopLesson, exercise as createControlledPractice }
