export const diagnostics = {
  en: {
    prompts: {
      teen: 'Write a short message to your classmates. The library is being painted on Thursday. The study group will meet in Room 6 at lunchtime. Explain the change and tell people what to bring: a notebook and the reading handout.',
      adult: 'Write a short message to your neighbours. The main entrance will be closed for repairs on Saturday. Residents should enter through the side gate on Oak Street and bring their access card. Explain the change and what readers should do.',
    },
    items: [
      {
        unit: 'sentence',
        question: 'The footpath flooded overnight. The walking group changed its route. Which sentence connects the facts accurately?',
        options: [
          'The footpath flooded because the group changed its route.',
          'The group changed its route because the footpath flooded.',
          'The group changed its route before the footpath flooded.',
        ],
        answer: 1,
        explanation: 'The flood is the cause. Changing the route is the result.',
      },
      {
        unit: 'paragraph',
        question: 'You recommend adding a bench at a bus stop. Which detail best explains why the bench would help?',
        options: [
          'The stop sign was repainted last month.',
          'The stop is on a street with several shops.',
          'Passengers often wait twenty minutes and have nowhere to sit.',
        ],
        answer: 2,
        explanation: 'The waiting time and lack of seating explain the benefit of a bench.',
      },
      {
        unit: 'text',
        question: 'A workshop has moved to another room. How should you organise a short notice for people arriving soon?',
        options: [
          'Give the new room and time first, then explain the change and how to get there.',
          'Describe how the workshop was organised, then mention the new room at the end.',
          'Start with directions, then explain the reason, and leave the new room number out.',
        ],
        answer: 0,
        explanation: 'Readers who are already on their way need the new location and time first.',
      },
    ],
    next: 'Your answers showed you can recognise these three writing choices. Try combining them in a short explanation.',
  },
  'pt-BR': {
    prompts: {
      teen: 'Escreva um recado à sua turma. A biblioteca será pintada na quinta-feira. O grupo de estudos vai se reunir na sala 6, no horário do almoço. Explique a mudança e avise que cada pessoa deve levar um caderno e o texto da aula.',
      adult: 'Escreva um aviso à vizinhança. A entrada principal ficará fechada para reparos no sábado. Os moradores devem entrar pelo portão lateral da Rua do Ipê e levar o cartão de acesso. Explique a mudança e oriente quem vai chegar.',
    },
    items: [
      {
        unit: 'sentence',
        question: 'A trilha alagou durante a noite. O grupo de caminhada mudou o percurso. Qual frase liga os fatos com clareza?',
        options: [
          'A trilha alagou porque o grupo mudou o percurso.',
          'O grupo mudou o percurso porque a trilha alagou.',
          'O grupo mudou o percurso antes de a trilha alagar.',
        ],
        answer: 1,
        explanation: 'O alagamento é a causa. A mudança de percurso é a consequência.',
      },
      {
        unit: 'paragraph',
        question: 'Você propõe instalar um banco no ponto de ônibus. Qual detalhe ajuda mais a explicar a utilidade do banco?',
        options: [
          'A placa do ponto foi pintada no mês passado.',
          'O ponto fica numa rua com várias lojas.',
          'Os passageiros costumam esperar vinte minutos sem ter onde sentar.',
        ],
        answer: 2,
        explanation: 'O tempo de espera e a falta de assentos explicam por que o banco seria útil.',
      },
      {
        unit: 'text',
        question: 'Uma oficina mudou de sala. Como organizar um aviso para quem já está a caminho?',
        options: [
          'Informe a nova sala e o horário, depois explique a mudança e como chegar.',
          'Conte como a oficina foi organizada e deixe o novo local para o final.',
          'Comece pelo caminho, explique o motivo e deixe o número da sala de fora.',
        ],
        answer: 0,
        explanation: 'Quem já está a caminho precisa encontrar o novo local e o horário rapidamente.',
      },
    ],
    next: 'Suas respostas mostram que você reconhece essas três escolhas de escrita. Experimente combiná-las em uma explicação curta.',
  },
}

export function recommendWorkshop(items, answers) {
  return items.find(item => answers[item.unit] !== item.answer)
}
