export const proposalPractice = {
  en: {
    scenario: 'The school garden has four spare planting trays and one volunteer on Thursdays. Eight beginners want to join. The volunteer can supervise only four beginners at a time.',
    controlled: [
      {
        question: 'Choose the recommendation that fits the resources.',
        options: ['Invite four beginners each Thursday on a rotating basis.', 'Invite all eight beginners together and assign each their own tray.'],
        answer: 0,
        responses: ['Yes. Four participants fit the number of trays and the supervision limit.', 'There are only four trays, and the volunteer can supervise four beginners at a time.'],
        hint: 'Check both limits before choosing.',
      },
      {
        question: 'Complete the recommendation with a reason. “We should rotate the places because …”',
        options: ['Thursday is a weekday.', 'each group would have enough trays and supervision.'],
        answer: 1,
        responses: ['Thursday tells the reader when the sessions happen. It does not explain why rotation helps.', 'Yes. The reason shows how the proposal uses the resources safely and fairly.'],
        hint: 'Choose a reason that connects the rotation to the stated limits.',
      },
      {
        question: 'Choose a way to check whether the trial was fair.',
        options: ['Record how many of the eight beginners actually got a place.', 'Count how many trays the garden owns.'],
        answer: 0,
        responses: ['Yes. This measures access, which is the purpose of the rotation.', 'The number of trays is already known. It does not show who had a chance to join.'],
        hint: 'What result would tell the committee whether people had a chance to participate?',
      },
    ],
    instruction: 'Use the same garden scenario. Write one complete sentence for each step. Keep the given facts and add a realistic way to evaluate the trial.',
    steps: [
      ['Recommend an action', 'Say what the committee should try and for how long.', 'I recommend that the committee …'],
      ['Explain why it fits', 'Use the number of trays or the supervision limit to justify your action.', 'This would work because …'],
      ['Check the outcome', 'Say what the committee should record and what that would tell them.', 'At the end of the trial, the committee should check …'],
    ],
    sample: 'I recommend that the committee rotate four places each Thursday for one month. This would work because each group would have enough trays and the volunteer could supervise everyone. At the end of the trial, the committee should check whether all eight beginners had a chance to participate.',
    check: 'Compare your paragraph with the example. Can the reader underline an action, point to a fact that justifies it, and name the result that will be checked? Different wording and reasonable trial lengths are possible.',
    next: 'Now use the new brief below. Start with a recommendation, then compare it with a realistic alternative using the brief’s constraints. Finish with a next step and a measure of success.',
  },
  'pt-BR': {
    scenario: 'O centro cultural tem quatro computadores livres às quartas e uma monitora disponível. Oito moradores pediram ajuda para usar serviços digitais. A monitora consegue atender até quatro pessoas por encontro.',
    controlled: [
      {
        question: 'Qual proposta respeita os recursos disponíveis?',
        options: ['Atender quatro moradores por quarta-feira, em sistema de rodízio.', 'Atender os oito moradores no mesmo horário, cada um em seu computador.'],
        answer: 0,
        responses: ['Isso. Quatro pessoas cabem no limite de computadores e de acompanhamento.', 'Há quatro computadores livres e a monitora consegue acompanhar apenas quatro pessoas por encontro.'],
        hint: 'Confira os dois limites antes de escolher.',
      },
      {
        question: 'Complete a justificativa. “O rodízio ajudaria porque…”',
        options: ['a quarta-feira é um dia útil.', 'cada grupo teria computadores suficientes e apoio da monitora.'],
        answer: 1,
        responses: ['O dia indica quando o atendimento ocorre. Falta explicar a vantagem do rodízio.', 'Isso. A justificativa liga o rodízio aos recursos que o centro tem.'],
        hint: 'Procure uma razão que relacione a proposta aos limites informados.',
      },
      {
        question: 'Como verificar se o teste ampliou o acesso?',
        options: ['Registrar quantas das oito pessoas conseguiram participar.', 'Contar quantos computadores o centro possui.'],
        answer: 0,
        responses: ['Isso. O registro mostra quem teve oportunidade de participar.', 'A quantidade de computadores já é conhecida. Ela não indica quem foi atendido.'],
        hint: 'Que dado mostraria se as pessoas tiveram oportunidade de participar?',
      },
    ],
    instruction: 'Use a mesma situação do centro cultural. Escreva uma frase completa para cada etapa. Use os fatos dados e proponha uma forma viável de avaliar o teste.',
    steps: [
      ['Recomende uma ação', 'Diga o que a coordenação deve testar e por quanto tempo.', 'Sugiro que a coordenação …'],
      ['Justifique com um fato', 'Use a quantidade de computadores ou o limite de atendimento para explicar sua escolha.', 'A medida é viável porque …'],
      ['Indique como avaliar', 'Diga o que a coordenação deve registrar e por que esse dado importa.', 'Ao fim do teste, a coordenação deve verificar …'],
    ],
    sample: 'Sugiro que a coordenação ofereça quatro vagas por quarta-feira em rodízio, durante um mês. A medida é viável porque cada grupo terá computadores suficientes e poderá receber apoio da monitora. Ao fim do teste, a coordenação deve verificar se as oito pessoas tiveram oportunidade de participar.',
    check: 'Compare seu parágrafo com o exemplo. Quem lê consegue identificar a ação, encontrar o fato que a justifica e entender o que será avaliado? Outras formulações e prazos de teste razoáveis são possíveis.',
    next: 'Passe à nova situação abaixo. Comece pela recomendação, compare-a com uma alternativa usando os limites informados e termine com um próximo passo e uma forma de avaliar o resultado.',
  },
}
