export const complaint = {
  en: {
    id: 'complaint-letter-en', level: 'Development', title: 'Write a complaint letter',
    objective: 'Explain what went wrong, support the account with relevant details, and request a fair remedy.',
    audience: 'The manager of a repair service', purpose: 'Request a correction to completed work.',
    explanation: 'State the problem and when it happened. Include details the reader can verify. End with the action you want and keep the tone firm and courteous.',
    facts: 'Fictional scenario. A bicycle was returned after a brake repair, but the rear brake still did not work.',
    model: `Dear Service Manager,

I am writing about the brake repair on bicycle 724, collected on 8 May. When I tested it at home, the rear brake lever still reached the handlebar without slowing the wheel. The receipt lists a rear brake adjustment.

Please inspect the bicycle again and complete the adjustment at no extra charge if it was part of the original work. I can bring it in on Friday morning. Could you confirm whether that time is suitable?

Kind regards,
Alex Reed`,
    question: 'What does the customer want the shop to do?',
    options: ['Inspect the bicycle and correct the adjustment if covered', 'Replace the bicycle immediately'],
    answer: 0, responses: ['Yes. The request is specific and conditional on the original work.', 'The letter asks for an inspection and, if covered, a correction.'],
    hint: 'Read the two sentences beginning with “Please inspect”.',
    craft: {
      question: 'Why mention what is listed on the receipt?',
      options: ['To connect the complaint to work the shop can verify', 'To prove the shop intended to cause the problem'],
      answer: 0, responses: ['Yes. The receipt gives the reader something concrete to check.', 'The receipt establishes the work paid for. It gives no evidence about anyone’s intent.'],
      hint: 'Think about what the manager can look up before replying.',
    },
    worked: 'The opening gives a reference the reader can check. The description distinguishes the observed problem from a guess about its cause. The closing gives a specific remedy and a time to arrange it.',
    plan: 'List the transaction, the observed problem, a detail the reader can verify, and the remedy.',
    prompts: {
      teen: 'Write to a print shop. You paid for 25 posters, but collected 20. The order confirmation shows 25 and your event is on Friday. Ask for the remaining copies by Thursday.',
      adult: 'Write to a parcel service. A paid collection did not happen during the booked window on Monday. You have the booking confirmation. Ask to rebook without a second fee.',
    },
    examples: {
      teen: 'Refer to the quantity on the order confirmation and the number you actually received.',
      adult: 'Give the promised time window and explain the fee you want the service to waive.',
    },
    feedback: 'Check whether the recipient could investigate the problem using your details and knows what remedy you expect.',
    revision: 'Replace a vague criticism with an observable detail or a specific request.',
    checklist: ['I identified the service and the problem.', 'I included a detail the reader can verify.', 'I made a fair, specific request in a courteous tone.'],
    extension: 'Add a reasonable alternative if the first remedy is unavailable.',
    transfer: 'Write to a community centre. You booked a room with step-free access, but the allocated room can only be reached by stairs. Your confirmation shows the access requirement. Ask for a suitable room before the meeting.',
  },
  'pt-BR': {
    id: 'complaint-letter-pt-br', level: 'Desenvolvimento', title: 'Escreva uma carta de reclamação',
    objective: 'Relate um problema com fatos verificáveis e solicite uma solução clara.',
    audience: 'A gerência de uma assistência técnica', purpose: 'Solicitar a revisão de um reparo.',
    explanation: 'Identifique o serviço e relate o que observou. Indique documentos ou detalhes que ajudem a conferir o ocorrido. Faça um pedido específico com linguagem firme e respeitosa.',
    facts: 'Situação fictícia. Uma máquina de costura voltou de um conserto com o mesmo defeito.',
    model: `À gerência da assistência técnica,

Retirei a máquina de costura da ordem de serviço 382 no dia 8 de maio. Ao testá-la em casa, percebi que a linha continuava travando a cada poucos pontos. A ordem de serviço registra um ajuste no sistema de passagem da linha.

Solicito uma nova avaliação e, se o defeito estiver ligado ao serviço já pago, peço que o ajuste seja concluído sem nova cobrança. Posso levar a máquina na sexta-feira pela manhã. Poderiam confirmar se há atendimento nesse horário?

Atenciosamente,
Daniela Ramos`,
    question: 'Qual solução Daniela solicita?',
    options: ['Nova avaliação e conclusão do ajuste, se estiver coberto', 'Troca imediata da máquina por uma nova'],
    answer: 0, responses: ['Isso. Ela pede uma solução ligada ao reparo contratado.', 'O pedido é de avaliação e eventual correção do ajuste.'],
    hint: 'Leia o parágrafo que começa com “Solicito”.',
    craft: {
      question: 'O que a referência à ordem de serviço permite?',
      options: ['Conferir qual reparo foi contratado', 'Saber com certeza o que causou o defeito'],
      answer: 0, responses: ['Isso. A ordem permite verificar o serviço.', 'O documento registra o ajuste. A causa do defeito ainda precisa ser avaliada.'],
      hint: 'Pense no que a assistência consegue consultar pelo número informado.',
    },
    worked: 'A carta liga um defeito observado a um registro que a empresa pode consultar. O pedido estabelece o próximo passo sem presumir o resultado da avaliação.',
    plan: 'Anote o serviço, o problema observado, o dado verificável e a solução solicitada.',
    prompts: {
      teen: 'Escreva à papelaria. O comprovante registra vinte cartazes, mas você recebeu quinze. A feira da escola será na sexta. Solicite as cópias restantes até quinta.',
      adult: 'Escreva à empresa de entrega. A coleta paga não ocorreu na janela de segunda-feira registrada no comprovante. Peça um novo horário sem cobrança adicional.',
    },
    examples: {
      teen: 'Compare a quantidade do comprovante com a quantidade recebida e informe o prazo.',
      adult: 'Indique o dia e a janela da coleta e diga qual cobrança deve ser evitada.',
    },
    feedback: 'A empresa consegue identificar o serviço, verificar o problema e entender o que você solicita?',
    revision: 'Troque uma crítica genérica por um fato observável ou por um pedido específico.',
    checklist: ['Identifiquei o serviço e o problema.', 'Incluí um dado verificável.', 'Pedi uma solução justa em tom respeitoso.'],
    extension: 'Ofereça uma alternativa caso a primeira solução não possa ser atendida.',
    transfer: 'Escreva ao centro comunitário. Você reservou uma sala acessível, mas a sala indicada só tem acesso por escadas. A confirmação registra a necessidade de acesso sem degraus. Solicite uma sala adequada antes da reunião.',
  },
}

export const review = {
  en: {
    id: 'review-en', level: 'Development', title: 'Write a review',
    objective: 'Give a fair evaluation, support it with details, and recommend the experience to a particular audience.',
    audience: 'Readers of a community arts newsletter', purpose: 'Help readers decide whether to visit an exhibition.',
    explanation: 'Give just enough description to orient readers. Then explain how specific choices affected your experience and whom you would recommend it to.',
    facts: 'Original fictional exhibition. A gallery uses recordings and photographs to tell the story of a local river.',
    model: `A river you can hear

The exhibition River Voices pairs photographs of a local river with short recordings made at the same sites. It is small enough to see in half an hour.

The strongest display lets visitors compare a quiet stretch upstream with a noisy crossing near town. Hearing the difference makes the two photographs easier to interpret. Some recordings lack transcripts, however, so part of the story is harder to follow without headphones.

I would recommend the exhibition to visitors who like to explore places through sound. Anyone relying on written interpretation will find the photographs worthwhile but may miss some context.`,
    question: 'Which detail supports the reviewer’s positive judgement?',
    options: ['Comparing the two recordings helps interpret the photos', 'The exhibition is called River Voices'],
    answer: 0, responses: ['Yes. The reviewer explains what the comparison adds.', 'The title identifies the exhibition. It does not support an evaluation.'],
    hint: 'Look for a feature and what it helps the visitor do.',
    craft: {
      question: 'Why mention missing transcripts?',
      options: ['To explain a limitation that matters to some visitors', 'To summarise the history of the river'],
      answer: 0, responses: ['Yes. The limitation affects the recommendation.', 'The point concerns access to the exhibition, not the river’s history.'],
      hint: 'Compare the criticism with the final recommendation.',
    },
    worked: 'The first paragraph gives context. The second supports an evaluation with examples. The ending explains who will benefit most and qualifies the recommendation.',
    plan: 'Note what the reader needs to know, one strength and one limitation, and your recommendation.',
    prompts: {
      teen: 'Review a fictional school animation showcase for the school website. Short films include comments by their creators, but the timetable leaves little space between screenings.',
      adult: 'Review a fictional community photography walk. The guide offers demonstrations at each stop, but the route crosses uneven ground. Write for a neighbourhood newsletter.',
    },
    examples: {
      teen: 'Explain whether the creators’ comments helped the audience understand a decision in a particular film.',
      adult: 'Explain which visitors could benefit from the demonstrations and who might need a different route.',
    },
    feedback: 'Underline a judgement and the detail that supports it. Add the missing link if the reader has to infer it.',
    revision: 'Revise a judgement or recommendation so it follows from an example.',
    checklist: ['I introduced the subject briefly.', 'I explained my judgements with examples.', 'My recommendation is specific to the reader.'],
    extension: 'Rewrite the recommendation for another audience.',
    transfer: 'Review a fictional public talk for a community newsletter. The speaker used clear demonstrations and answered questions, but the slides were hard to read from the back. Explain your evaluation and recommend who might enjoy it.',
  },
  'pt-BR': {
    id: 'review-pt-br', level: 'Desenvolvimento', title: 'Escreva uma resenha',
    objective: 'Apresente uma avaliação fundamentada e faça uma recomendação para um público definido.',
    audience: 'Leitores de um jornal cultural de bairro', purpose: 'Ajudar o público a decidir se vale a visita.',
    explanation: 'Apresente a obra brevemente. Use características observáveis para explicar seu julgamento e diga para quem a experiência pode valer a pena.',
    facts: 'Exposição fictícia. Uma mostra apresenta fotografias e gravações de feiras livres da cidade.',
    model: `Uma feira para ver e ouvir

A mostra Vozes da Feira reúne fotografias de bancas e depoimentos curtos de feirantes. A visita leva cerca de meia hora.

O ponto mais interessante é ouvir duas gerações da mesma família contarem como aprenderam a trabalhar na feira. Ao lado dos retratos, os relatos dão contexto a gestos que poderiam passar despercebidos. Algumas gravações, porém, não têm transcrição, o que dificulta acompanhar parte da mostra sem fones.

Recomendo a visita a quem se interessa pela memória do bairro. As fotografias são fortes por si só, mas quem depende de leitura terá acesso a menos detalhes da história.`,
    question: 'Que detalhe sustenta uma avaliação positiva?',
    options: ['Os relatos ajudam a interpretar os retratos', 'A visita dura meia hora'],
    answer: 0, responses: ['Isso. A resenha explica o que os relatos acrescentam.', 'A duração orienta o visitante. O julgamento positivo tem outro apoio.'],
    hint: 'Procure um recurso da mostra e seu efeito na experiência.',
    craft: {
      question: 'Por que a resenha menciona a falta de transcrições?',
      options: ['Para explicar uma limitação relevante para parte do público', 'Para resumir a história das feiras'],
      answer: 0, responses: ['Isso. A limitação ajuda a fundamentar a recomendação final.', 'A falta de transcrições afeta o acesso à mostra.'],
      hint: 'Releia para quem a visita é recomendada.',
    },
    worked: 'A abertura situa o leitor. O desenvolvimento avalia recursos específicos. O encerramento apresenta uma recomendação com uma ressalva pertinente.',
    plan: 'Anote como apresentar a obra, um ponto forte, uma limitação e a recomendação.',
    prompts: {
      teen: 'Escreva para o jornal da escola uma resenha de uma mostra fictícia de curtas. Há comentários dos realizadores, mas o intervalo entre sessões é pequeno.',
      adult: 'Resenhe para o jornal de bairro um passeio fotográfico fictício. A guia demonstra técnicas em cada parada, mas parte do percurso tem piso irregular.',
    },
    examples: {
      teen: 'Mostre como um comentário ajuda a entender a montagem ou outra escolha de um curta.',
      adult: 'Explique a quem as demonstrações interessam e quem pode precisar de outro percurso.',
    },
    feedback: 'Identifique um julgamento e o detalhe que o sustenta. Explique a relação entre os dois.',
    revision: 'Revise uma avaliação ou recomendação para que ela decorra de um exemplo.',
    checklist: ['Apresentei brevemente o objeto da resenha.', 'Sustentei as avaliações com exemplos.', 'Fiz uma recomendação adequada ao público.'],
    extension: 'Adapte a recomendação para outro público.',
    transfer: 'Resenhe uma palestra fictícia para um boletim do bairro. A pessoa que apresentou usou demonstrações claras e respondeu a perguntas, mas os slides eram difíceis de ler ao fundo. Avalie a experiência e indique a quem ela interessa.',
  },
}

export const proposal = {
  en: {
    id: 'proposal-en', level: 'Advanced practice', title: 'Write a proposal',
    objective: 'Compare options under a constraint and recommend a feasible action with a way to evaluate it.',
    audience: 'A community workshop committee', purpose: 'Recommend a trial that widens access.',
    explanation: 'Make the decision and criteria clear. Compare realistic options, consider a credible objection, and specify who should do what next.',
    facts: 'Fictional brief. One supervisor and six benches are available on Wednesday evenings. Existing members currently use four benches. Beginners have asked for a quieter session.',
    model: `Proposal report: An evening trial for beginners

Purpose and scope
This report compares two ways of giving beginners access to the workshop on Wednesdays within current staffing limits.

Recommended option
The committee should reserve two Wednesday benches for beginners for four weeks. A dedicated beginners’ evening would allow focused instruction, but would displace existing members or require another supervisor. Reserving two benches uses the capacity already available.

Staffing and access
The supervisor could run a short induction at the start of the evening, after which beginners would work on one simple project. To avoid overloading the supervisor, the bookings should be capped at two new participants per session.

Conclusion and evaluation
The committee should approve a four-week trial. At the end, it should review bookings, ask participants whether they could work independently, and check whether existing members lost access. If demand exceeds the available capacity, the committee can use that evidence to decide whether another session is warranted.`,
    question: 'What is the recommended first step?',
    options: ['Reserve two benches for a four-week trial', 'Create a full beginners’ evening immediately'],
    answer: 0, responses: ['Yes. The recommendation uses the existing capacity.', 'A dedicated evening is considered, but it raises staffing and access problems.'],
    hint: 'Look under Recommended option.',
    craft: {
      question: 'Why check whether existing members lost access?',
      options: ['To evaluate a trade-off alongside the benefit for beginners', 'To estimate the cost of new equipment'],
      answer: 0, responses: ['Yes. A successful trial should help beginners without unnecessarily excluding existing members.', 'The measure concerns access, not the equipment budget.'],
      hint: 'Which two groups could be affected by the same decision?',
    },
    worked: 'The introduction identifies the decision. The body compares the options and explains how the booking limit protects access. The conclusion asks for approval and specifies how to evaluate the trial.',
    plan: 'Outline the decision in an introduction. Compare options under descriptive subheadings. In the conclusion, name the action to approve and how to evaluate it.',
    prompts: {
      teen: 'Propose how a school club should use two weekly lunchtime slots. New members want coaching, while current members need rehearsal time. One teacher can supervise and the room holds twelve.',
      adult: 'Propose how a public library should introduce digital help. It can offer one staff hour a week and has three public computers. Compare individual appointments with a small group session.',
    },
    examples: {
      teen: 'Compare the options by access for new and existing members and by how easily the teacher can supervise.',
      adult: 'Explain which kinds of queries a group session can handle and which may need privacy.',
    },
    feedback: 'Check that the proposed action follows from the criteria and can be carried out using the resources provided.',
    revision: 'Make the trade-off or evaluation method more explicit.',
    checklist: ['I compared feasible options using clear criteria.', 'I addressed a realistic objection.', 'I specified a next step and how to judge its results.'],
    extension: 'Explain what evidence would make you revise your recommendation.',
    transfer: 'Write a proposal to a community garden committee. There are twelve plots and a waiting list. Compare sharing current plots with creating a communal bed. Consider maintenance and how to evaluate a short trial.',
  },
  'pt-BR': {
    id: 'proposal-pt-br', level: 'Prática avançada', title: 'Escreva uma proposta',
    objective: 'Compare alternativas com recursos limitados e recomende uma ação viável com critérios de avaliação.',
    audience: 'O conselho de uma biblioteca comunitária', purpose: 'Escolher como ampliar o horário de atendimento.',
    explanation: 'Apresente a decisão e os critérios. Compare alternativas viáveis, trate de uma objeção e indique quem deve agir, como e com que objetivo.',
    facts: 'Situação fictícia. A biblioteca dispõe de duas horas extras de atendimento por semana. Jovens pediram um horário após a aula e moradores trabalham aos sábados pela manhã.',
    model: `Relatório de proposta: horário experimental para a biblioteca

Finalidade
Este relatório compara duas formas de ampliar o horário de atendimento com os recursos disponíveis.

Horário recomendado e justificativa
Sugiro usar as duas horas extras na quarta-feira à tarde durante um mês. Abrir no sábado também atenderia parte do bairro, mas a equipe não teria apoio dos voluntários nesse turno. Na quarta, dois voluntários já estão disponíveis para orientar os visitantes.

Acesso e acompanhamento
O horário de quarta pode deixar de fora moradores que trabalham até mais tarde. Para conhecer essa demanda, a equipe pode registrar pedidos de horário alternativo durante o período de teste, inclusive por telefone.

Conclusão e encaminhamento
Recomendo aprovar um mês de teste na quarta-feira. Ao final do mês, o conselho deve avaliar o número de empréstimos e de novos visitantes e comparar esses dados com os pedidos de sábado. Assim, poderá decidir se mantém a quarta-feira ou se busca apoio para oferecer outro horário.`,
    question: 'Qual ação o texto propõe inicialmente?',
    options: ['Testar duas horas a mais na quarta-feira durante um mês', 'Abrir aos sábados de forma permanente'],
    answer: 0, responses: ['Isso. O teste usa o apoio disponível e tem prazo definido.', 'O sábado aparece como alternativa que ainda exige apoio.'],
    hint: 'Leia a seção Horário recomendado e justificativa.',
    craft: {
      question: 'Para que registrar os pedidos de horário alternativo?',
      options: ['Para considerar quem talvez não consiga participar do teste', 'Para contar esses pedidos como empréstimos'],
      answer: 0, responses: ['Isso. Os pedidos ajudam a avaliar uma demanda que os empréstimos sozinhos não mostram.', 'As duas informações respondem a perguntas diferentes.'],
      hint: 'Pense no que os números do atendimento de quarta deixariam de mostrar.',
    },
    worked: 'A introdução identifica a decisão. O desenvolvimento compara alternativas pelo apoio disponível e pelo acesso. A conclusão pede a aprovação do teste e indica os dados que orientarão a decisão seguinte.',
    plan: 'Apresente a decisão na introdução. Compare alternativas em seções com subtítulos. Na conclusão, indique a ação que pede aprovação e como avaliar o resultado.',
    prompts: {
      teen: 'Proponha ao grêmio como usar dois intervalos por semana para acolher novos integrantes e manter os ensaios. Há uma professora disponível e a sala comporta doze pessoas.',
      adult: 'Proponha ao centro comunitário uma forma de oferecer orientação digital. Há três computadores e uma hora semanal de atendimento. Compare atendimento individual e em pequenos grupos.',
    },
    examples: {
      teen: 'Compare quem teria acesso em cada opção e como a professora acompanharia o grupo.',
      adult: 'Explique quais dúvidas podem ser tratadas em grupo e quais exigem privacidade.',
    },
    feedback: 'Confira se a recomendação decorre dos critérios e cabe nos recursos informados.',
    revision: 'Explique melhor uma consequência da escolha ou o critério usado para avaliar o teste.',
    checklist: ['Comparei alternativas viáveis com critérios claros.', 'Respondi a uma objeção concreta.', 'Indiquei o próximo passo e como avaliar seus resultados.'],
    extension: 'Explique qual resultado faria você repensar a recomendação.',
    transfer: 'Escreva ao conselho de uma horta comunitária. Há doze canteiros e uma fila de espera. Compare dividir os canteiros existentes e criar um canteiro coletivo. Considere a manutenção e proponha como avaliar um teste.',
  },
}
