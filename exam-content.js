export const examGroups = [
  {
    title: 'IELTS',
    links: [
      ['Academic Writing', 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing'],
      ['General Training Writing', 'https://ielts.org/take-a-test/test-types/ielts-general-training-test/ielts-general-training-format-writing'],
    ],
    tasks: ['ielts-academic', 'ielts-letter', 'ielts-essay'],
  },
  {
    title: 'TOEFL iBT',
    links: [['Writing', 'https://www.ets.org/toefl/test-takers/ibt/about/content/writing.html']],
    tasks: ['toefl-sentence', 'toefl-email', 'toefl-discussion'],
  },
]

export const examTasks = {
  'ielts-academic': {
    title: 'IELTS Academic · Task 1',
    skill: ['Resuma e compare dados', 'Summarise and compare data'],
    guidance: ['Reserve cerca de 20 minutos e escreva pelo menos 150 palavras. Identifique as tendências principais antes de selecionar números. Use os dados como apoio e evite explicar causas que o material não informa.', 'Allow about 20 minutes and write at least 150 words. Identify the main trends before selecting figures. Use data to support comparisons and avoid inferring causes the material does not give.'],
    prompt: 'The table shows attendance at three weekly activities at a community centre in 2022, 2023 and 2024. Summarise the main features and make comparisons where relevant.',
    table: [['Activity', '2022', '2023', '2024'], ['Art', 30, 36, 48], ['Fitness', 52, 50, 46], ['Language exchange', 18, 25, 37]],
    model: `The table compares attendance at three weekly activities at a community centre over the period from 2022 to 2024.

Overall, attendance at art and language exchange increased, while the fitness group attracted slightly fewer participants by the end of the period. Fitness began as the most popular activity, but art overtook it in the final year. Language exchange remained the smallest group in all three years.

In 2022, 52 people attended fitness, compared with 30 at art and 18 at language exchange. The following year, fitness attendance slipped to 50. Art and language exchange both grew, reaching 36 and 25 respectively.

By 2024, art attendance had risen to 48, just two more than fitness. Attendance at language exchange more than doubled over the full period, increasing by 19 to reach 37. The gap between the largest and smallest groups also narrowed considerably, from 34 participants in 2022 to just 11 in 2024.`,
    notice: ['O segundo parágrafo resume as tendências e a mudança de liderança. Os números dos parágrafos seguintes sustentam essa visão geral.', 'The second paragraph gives an overview of the trends and change in ranking. The figures in later paragraphs support that overview.'],
    check: [
      ['Incluí uma visão geral das mudanças mais importantes.', 'I gave an overview of the most important changes.'],
      ['Comparei categorias e usei números exatos para sustentar a comparação.', 'I compared categories and used accurate figures to support my comparisons.'],
      ['Organizei as informações em vez de listar cada célula.', 'I grouped information instead of listing every cell.'],
    ],
    transfer: 'The table shows how many visitors used three services at a library in 2023 and 2025. Summarise the main changes and make comparisons where relevant.',
    transferTable: [['Service', '2023', '2025'], ['Book loans', 420, 380], ['Study rooms', 180, 310], ['Computer sessions', 250, 260]],
    minimum: 150,
  },
  'ielts-letter': {
    title: 'IELTS General Training · Task 1',
    skill: ['Escreva uma carta para a situação', 'Write a letter for a situation'],
    guidance: ['Reserve cerca de 20 minutos e escreva pelo menos 150 palavras. Cubra cada ponto do enunciado e ajuste o registro ao destinatário. Use parágrafos com funções distintas.', 'Allow about 20 minutes and write at least 150 words. Cover each bullet in the task and choose a register appropriate for the recipient. Give each paragraph a clear purpose.'],
    prompt: 'You are enrolled in an evening course and will miss the next session. Write to the course coordinator. In your letter, explain why you will be absent, ask how to catch up, and say what help you need for the following session.',
    model: `Dear Course Coordinator,

I am writing to let you know that I will be unable to attend next Tuesday’s bookkeeping class. My employer has scheduled a stocktake that evening, and I will need to stay at work until the team has finished. I expect to return to class the following week.

Could you tell me which chapters the class will cover? If there is a worksheet, I would be grateful if you could email me a copy or let me know where I can collect it. I can complete the work on Thursday and bring any questions to the next session.

I understand that we will start a group project when I return. Would it be possible to find out which group I will join and what preparation it will expect from me? That would help me contribute from the start even though I will have missed the introduction.

Thank you for your help.

Yours faithfully,
Alex Morgan`,
    notice: ['Cada parágrafo responde a um ponto. A linguagem é cordial e direta porque o destinatário é a coordenação do curso.', 'Each body paragraph addresses a task point. The register is polite and direct because the recipient is the course coordinator.'],
    check: [
      ['Respondi aos três pontos com detalhes suficientes.', 'I covered all three bullet points with enough detail.'],
      ['Usei saudação, despedida e tom adequados ao leitor.', 'My greeting, closing and tone suit the reader.'],
      ['O destinatário consegue identificar o que precisa responder ou fazer.', 'The recipient can identify what they need to answer or do.'],
    ],
    transfer: 'You borrowed a bike from a friend and need to keep it an extra day. Write to your friend. Explain why you need it, say when and where you will return it, and offer an alternative if your friend needs it sooner.',
    minimum: 150,
  },
  'ielts-essay': {
    title: 'IELTS · Task 2',
    skill: ['Construa um ensaio argumentativo', 'Develop an argumentative essay'],
    guidance: ['Reserve cerca de 40 minutos e escreva pelo menos 250 palavras. Examine o comando: ele pode pedir uma posição, uma discussão de duas opiniões, causas e soluções ou respostas a duas perguntas. Responda a todas as partes e desenvolva suas razões.', 'Allow about 40 minutes and write at least 250 words. Inspect the instructions: they may ask for a position, a discussion of two views, causes and solutions, or answers to two questions. Address every part and develop your reasons.'],
    prompt: 'Some people think cities should make public transport cheaper. Others believe they should first improve how often services run. Discuss both views and give your own opinion.',
    model: `Cities that want more people to use public transport must consider both what a trip costs and whether a suitable service is available. Lower fares can make existing routes accessible to more passengers. However, where long gaps between services are the main obstacle, improving frequency should come first.

The strongest case for lower fares concerns people who already live near a useful route but cannot afford to travel regularly. For a worker who pays for several journeys each week, even a small reduction on each trip can make a real difference over a month. A discounted pass could also allow someone looking for work to attend interviews further from home. In places with a reliable network, lower fares may therefore be the most direct way to widen access.

On the other hand, a cheap ticket has limited value when the last bus leaves before a shift ends. More frequent services at relevant times can make journeys possible that passengers would otherwise make by car or miss altogether. Frequency can also make connections less risky: missing one bus matters less when the next one arrives soon. These benefits are especially important on routes used by shift workers or people making journeys that require a transfer.

In my view, cities should identify the barrier on each route before spending money. Where passengers cannot make the journey at all, I would prioritise a minimum level of service. Where buses already run frequently but regular travel remains unaffordable, targeted fare reductions are more likely to help. This would address the problem people actually face rather than applying the same solution everywhere.`,
    notice: ['A resposta discute as duas opiniões e sustenta uma posição desde a abertura. Cada razão inclui uma explicação concreta sobre quem seria beneficiado.', 'The response discusses both views and gives a position from the opening. Each reason explains concretely who would benefit and why.'],
    check: [
      ['Respondi às tarefas do enunciado e mantive minha posição clara.', 'I answered all parts and kept my position clear.'],
      ['Cada parágrafo desenvolve uma ideia com razões ou exemplos.', 'Each paragraph develops one idea with reasons or examples.'],
      ['Revisei a progressão, o vocabulário e a variedade e precisão das frases.', 'I reviewed progression, vocabulary, and sentence range and accuracy.'],
    ],
    transfer: 'Many residents throw away items that could be repaired. What are the main reasons for this, and what could local organisations do to encourage repair? Support your answer with reasons and examples.',
    minimum: 250,
  },
  'toefl-sentence': {
    title: 'TOEFL iBT · Build a Sentence',
    skill: ['Organize palavras em uma frase', 'Put words in sentence order'],
    guidance: ['Observe quem pratica a ação e onde fica o verbo. Em perguntas diretas, verifique se o auxiliar vem antes do sujeito. Em perguntas indiretas, mantenha a ordem de declaração após a palavra interrogativa.', 'Identify the subject and locate the verb. In direct questions, check whether the auxiliary comes before the subject. In embedded questions, keep statement order after the question word.'],
    sentences: [
      { cue: 'Ask when the workshop begins.', parts: ['the workshop', 'does', 'begin', 'when'], answer: 'When does the workshop begin?', note: ['A pergunta direta usa “does” antes do sujeito e “begin” na forma base.', 'The direct question puts “does” before the subject and uses the base form “begin”.'] },
      { cue: 'Ask politely where the group is meeting.', parts: ['the group', 'could', 'is meeting', 'you tell me', 'where'], answer: 'Could you tell me where the group is meeting?', note: ['Depois de “where”, a pergunta indireta mantém o sujeito antes do verbo.', 'After “where”, the embedded question keeps the subject before the verb.'] },
      { cue: 'Explain why a deadline changed.', parts: ['the system', 'the deadline', 'was down', 'because', 'was extended'], answer: 'The deadline was extended because the system was down.', alternatives: ['Because the system was down, the deadline was extended.'], note: ['As duas ordens expressam a mesma relação. A oração com “because” dá o motivo.', 'Both orders express the same relationship. The clause with “because” gives the reason.'] },
    ],
  },
  'toefl-email': {
    title: 'TOEFL iBT · Write an Email',
    skill: ['Responda por e-mail a uma situação', 'Respond to a situation by email'],
    guidance: ['Identifique sua relação com o destinatário e transforme os pontos do enunciado em ações. Use frases curtas quando ajudarem a tornar uma pergunta ou pedido mais fácil de responder.', 'Identify your relationship to the recipient and turn the points in the task into clear actions. Use short sentences when they make a request or question easier to answer.'],
    prompt: 'You reserved a room for your university project group, but the confirmation shows the wrong time. Email the booking team. Explain the problem, ask them to correct the booking, and ask what other room is available if the change cannot be made.',
    model: `Subject: Correction to Thursday room booking

Dear Room Booking Team,

I reserved Room 204 for our project group from 2 to 3 p.m. this Thursday, but the confirmation says 3 to 4 p.m. Could you check whether the booking can be changed to the original time?

If Room 204 is already taken at 2 p.m., could you suggest another room that seats six and has a screen? We need to review our slides together before class.

Thank you for checking.

Best regards,
Dana Lee`,
    notice: ['O texto informa primeiro a divergência. Em seguida, pede uma correção e oferece as condições para uma alternativa.', 'The email states the discrepancy first, then asks for a correction and gives the conditions for an alternative.'],
    check: [['Expliquei o problema com dados concretos.', 'I explained the problem using specific details.'], ['Fiz os pedidos que o enunciado exige, com tom adequado.', 'I made the requested points in an appropriate tone.']],
    transfer: 'You registered for a campus workshop but did not receive the preparation materials. Email the organiser. Identify the workshop, explain what is missing, and ask what to do if the materials cannot be sent before the session.',
  },
  'toefl-discussion': {
    title: 'TOEFL iBT · Write for an Academic Discussion',
    skill: ['Contribua para uma discussão acadêmica', 'Contribute to an academic discussion'],
    guidance: ['Responda diretamente à pergunta da professora ou do professor. Considere uma ideia dos colegas e acrescente uma razão, exemplo ou condição que ajude o grupo a avançar. Organize uma contribuição breve com seu próprio ponto de vista.', 'Answer the instructor’s question directly. Consider a classmate’s point and add a reason, example or condition that moves the discussion forward. Make a brief contribution in your own voice.'],
    prompt: `Professor: Should universities keep some study spaces open overnight?

Maya: Yes. Students with jobs may only be able to study after their shifts.

Luis: I disagree. Staffing all those buildings at night would be expensive.

Write a contribution that states and supports your position and responds to a point in the discussion.`,
    model: `I support keeping one study space open overnight during exam weeks. As Maya points out, students who work late may have few alternatives, particularly if they share a room at home. Luis is right that opening every building would be costly, but the university could start with one monitored room near campus security. There is also a way to check whether the extra hours are worth funding: record how many people use the room after midnight and ask whether they had another quiet place to work. That evidence would help the university decide whether to continue the service.`,
    notice: ['A resposta reconhece os dois pontos e acrescenta uma solução limitada e uma forma de avaliar o resultado.', 'The response acknowledges both points and adds a limited trial and a way to evaluate it.'],
    check: [['Respondi à pergunta com uma posição clara.', 'I answered the question with a clear position.'], ['Relacionei meu ponto ao debate e acrescentei uma contribuição própria.', 'I connected my point to the discussion and added a contribution of my own.']],
    transfer: `Professor: Should introductory courses assign group projects in the first month?

Elena: Yes. Working together helps new students get to know someone quickly.

Noah: It may be unfair to assign group grades before people learn to work as a team.

Add your view to the discussion. Support it with a reason or example and respond to one point already raised.`,
  },
}
