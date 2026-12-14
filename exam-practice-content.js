export const examPractice = {
  'ielts-academic': {
    question: 'Which opening gives an overview of the table?',
    options: ['Attendance at art and language exchange rose, while fitness declined slightly.', 'Art had 30 participants in 2022.'],
    responses: [
      ['Isso. A frase reúne as tendências gerais das três atividades.', 'Yes. The sentence groups the overall trends across all three activities.'],
      ['Esse dado pode apoiar o parágrafo de detalhes. A visão geral precisa mostrar o quadro mais amplo.', 'That figure could support a detail paragraph. The overview needs the larger picture.'],
    ],
    steps: [
      [['Escreva uma visão geral das tendências.', 'Write an overview of the trends.'], 'Overall, attendance …'],
      [['Compare arte e atividade física em 2024.', 'Compare art and fitness in 2024.'], 'By 2024, art …, compared with …'],
    ],
    sample: 'Overall, art and language exchange gained participants, while fitness declined slightly. By 2024, art had 48 participants, two more than fitness.',
  },
  'ielts-letter': {
    question: 'Which sentence fits the relationship with the course coordinator?',
    options: ['Send me whatever you do next week.', 'Would you be able to tell me which chapters the class will cover?'],
    responses: [
      ['O pedido é vago e tem tom de ordem.', 'The request is vague and sounds like an instruction.'],
      ['Isso. A pergunta é cordial e diz exatamente o que o coordenador deve informar.', 'Yes. The question is courteous and specifies what the coordinator should provide.'],
    ],
    steps: [
      [['Explique a falta com um motivo concreto.', 'Explain the absence with a specific reason.'], 'I will be unable to attend because …'],
      [['Faça um pedido que ajude a recuperar a aula.', 'Make one request that helps you catch up.'], 'Would you be able to …?'],
    ],
    sample: 'I will be unable to attend because I am working late on Tuesday. Would you be able to send me the worksheet so I can complete it before the next session?',
  },
  'ielts-essay': {
    question: 'Which thesis both takes a position and makes room for the two views?',
    options: ['Both policies can help, but I would prioritise frequency where existing routes are too infrequent to use.', 'There are arguments about public transport.'],
    responses: [
      ['Isso. A tese reconhece as duas medidas e apresenta uma prioridade com condição.', 'Yes. It acknowledges both policies and gives a clear, qualified priority.'],
      ['A frase apresenta o tema, mas o leitor ainda não conhece a posição do autor.', 'This introduces the topic without telling the reader the writer’s position.'],
    ],
    steps: [
      [['Explique quando a tarifa mais baixa ajuda.', 'Explain when cheaper fares help.'], 'Lower fares are most useful when …'],
      [['Apresente sua prioridade e justifique.', 'State your priority and give a reason.'], 'I would prioritise … in places where … because …'],
    ],
    sample: 'Lower fares are most useful when passengers already have a reliable route but struggle to pay for regular trips. I would prioritise frequency in places where the last bus leaves before a shift ends, because lower prices cannot make that missing journey possible.',
  },
  'toefl-email': {
    question: 'Which request could the booking team act on immediately?',
    options: ['Can you fix the problem soon?', 'Could you move our Thursday booking for Room 204 back to 2 p.m.?'],
    responses: [
      ['A equipe ainda precisaria identificar a reserva e saber o horário correto.', 'The team would still need to identify the booking and the correct time.'],
      ['Isso. A frase identifica a reserva e a mudança solicitada.', 'Yes. It identifies the booking and the exact change requested.'],
    ],
    steps: [
      [['Explique a divergência entre os dois horários.', 'Explain the discrepancy between the two times.'], 'I requested …, but the confirmation shows …'],
      [['Peça uma alternativa com as características necessárias.', 'Ask for an alternative with the features you need.'], 'If Room 204 is unavailable, could you …?'],
    ],
    sample: 'I requested Room 204 from 2 to 3 p.m. on Thursday, but the confirmation shows 3 to 4 p.m. If Room 204 is unavailable at 2, could you suggest another room for six people with a screen?',
  },
  'toefl-discussion': {
    question: 'Which reply adds something to the discussion?',
    options: ['I agree with Maya that late access could help. A trial during exam weeks could show how many students actually use it.', 'I agree with Maya that students with jobs study after their shifts.'],
    responses: [
      ['Isso. A resposta retoma uma ideia e acrescenta um teste que ajudaria a decidir.', 'Yes. It connects to a classmate and adds a test that could inform the decision.'],
      ['A frase retoma o argumento, mas ainda falta uma contribuição própria.', 'The sentence repeats the argument. Add a contribution of your own.'],
    ],
    steps: [
      [['Relacione sua posição à fala de um colega.', 'Connect your position to one classmate’s point.'], 'I agree with … that …, but …'],
      [['Acrescente um exemplo, uma condição ou uma forma de avaliar.', 'Add an example, a concrete condition or a way to evaluate the idea.'], 'One way to test this would be …'],
    ],
    sample: 'I agree with Luis that staffing every building overnight would be costly, but opening one room is a more realistic option. One way to test this would be to count how many students use the room after midnight during exam weeks.',
  },
}
