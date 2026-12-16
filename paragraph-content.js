export const paragraphContent = {
  en: {
    title: 'Topic Sentences and Paragraph Writing',
    concept: 'The topic is what the paragraph is about. The controlling idea is the specific point it makes about that topic. A topic sentence often states both. Select details that support that point, explain their connection, and close where the reader has enough information. A conclusion can help, but every paragraph need not end with one.',
    models: [
      ['Foundation', [
        ['A later bus would help students stay for after-school activities.', 'Topic sentence. The topic is a later bus. The controlling idea is that it would help students take part.'],
        ['The last bus leaves at 3:40, ten minutes before most clubs finish.', 'Supporting fact. The schedules show a specific obstacle.'],
        ['A 4:15 bus would give students time to finish their activities and still get home.', 'Explanation. This sentence shows how the change would remove the obstacle.'],
      ]],
      ['Intermediate', [
        ['The community kitchen has an unused preparation room on Tuesdays.', 'Context. The available room makes the proposal possible.'],
        ['The kitchen could offer a quiet session for people learning to cook.', 'Topic sentence. Here the point follows a piece of context.'],
        ['A small group could ask questions and practise each step without the noise of the main kitchen.', 'Development. The sentence shows how the proposal would help beginners.'],
        ['A trial session would help the organisers decide whether to make it regular.', 'Closing step. This gives the reader a concrete way to test the idea.'],
      ]],
    ],
    choices: [
      ['A. Identify the topic sentence', 'Which sentence states the main point of the Foundation model?', [
        ['A later bus would help students stay for after-school activities.', 'Yes. It states the proposal and the benefit the paragraph develops.'],
        ['The last bus leaves at 3:40, ten minutes before most clubs finish.', 'This supplies a fact. Look for the sentence that gives the proposal and its benefit.'],
      ]],
      ['B. Separate topic and controlling idea', 'Which pair describes the Foundation model?', [
        ['Topic: club finishing times. Controlling idea: buses exist.', 'Those details miss the proposal and the benefit.'],
        ['Topic: a later bus. Controlling idea: it would help students attend activities.', 'Yes. The topic names the subject and the controlling idea says why it matters.'],
      ]],
      ['Choose relevant support', 'Which fact best supports putting a bench at a bus stop?', [
        ['The stop has a new sign.', 'The sign does not explain a need for seating.'],
        ['Passengers often wait twenty minutes standing.', 'Yes. The wait explains why passengers would use the bench.'],
      ]],
      ['D. Find the irrelevant sentence', 'Read this paragraph and choose the sentence that does not help explain the proposal.', [
        ['The repair café should post instructions beside the tool shelf.', 'This introduces the point.'],
        ['The building was painted blue last year.', 'Yes. The colour does not explain why instructions would help.'],
        ['New visitors would know which tools they can borrow.', 'This explains a benefit of the instructions.'],
      ]],
    ],
    ordering: [
      'A covered waiting area would make the station more comfortable in wet weather.',
      'The station has an unused space beside the entrance.',
      'It currently has no shelter near the pickup point.',
      'A roof over that space could give passengers somewhere dry to wait.',
    ],
    orderNote: 'Introduce the proposal first, then give the two facts in either order. Put the roof sentence last so “that space” has already been introduced.',
    prompts: {
      teen: 'Write to your school council. Propose keeping a quiet room open at lunch. The cafeteria is crowded and the library is closed at noon. Explain how the room would help students.',
      adult: 'Write to your building committee. Propose placing a noticeboard by the lift. Notices currently appear only in a messaging group and some residents miss them. Explain how the board would help.',
    },
    fields: ['Topic sentence', 'First supporting sentence', 'Second supporting sentence', 'Specific example', 'Concluding sentence'],
    weak: 'The community centre should lend umbrellas. It would be useful.',
    expansionFacts: 'The centre is five minutes from the bus stop. Visitors sometimes arrive without rain gear. Ten donated umbrellas are available.',
    improved: 'The community centre could lend donated umbrellas. Visitors without rain gear would be able to reach the bus stop without getting soaked. A basket by the exit would make the umbrellas easy to find.',
    checklist: ['I can identify the paragraph’s main point.', 'My details support the point and I explain how.', 'The reader can follow the order and understand the ending.'],
    transfer: {
      teen: 'Write one paragraph to the school event team recommending a sign-in desk near the main doors. Visitors have been arriving in two different corridors, and volunteers are available near the entrance. Explain how your proposal would help.',
      adult: 'Write one paragraph to a park committee recommending a map at the west gate. The path forks just inside the gate and the toilets cannot be seen from there. Explain how a map would help first-time visitors.',
    },
  },
  'pt-BR': {
    title: 'Frase-núcleo e construção de parágrafos',
    concept: 'O tema é o assunto do parágrafo. A ideia central é o ponto específico que o texto desenvolve sobre esse assunto. A frase-núcleo costuma reunir os dois. Escolha detalhes pertinentes e explique como eles sustentam a ideia. Uma frase final pode ajudar, mas nem todo parágrafo precisa de uma conclusão explícita.',
    models: [
      ['Fundamentos', [
        ['Ampliar o horário da biblioteca ajudaria quem estuda à noite a retirar livros.', 'Frase-núcleo. O tema é o horário da biblioteca. A ideia central é o benefício para quem estuda à noite.'],
        ['A biblioteca fecha às 18h, meia hora antes de começar a primeira aula noturna.', 'Fato de apoio. Os horários mostram uma dificuldade concreta.'],
        ['Com atendimento até as 19h, a turma poderia pegar livros antes da aula ou durante o intervalo inicial.', 'Explicação. O novo horário daria à turma uma oportunidade de usar o serviço.'],
      ]],
      ['Desenvolvimento', [
        ['Há um terreno vazio ao lado da unidade de saúde do bairro.', 'Contexto. O local disponível ajuda a entender a proposta.'],
        ['Uma horta comunitária nesse espaço poderia aproximar moradores que pouco se conhecem.', 'Frase-núcleo. A ideia aparece depois da apresentação do local.'],
        ['Com dias de plantio em grupo, vizinhos teriam uma atividade em comum e poderiam trocar mudas e experiências.', 'Desenvolvimento. A frase mostra como a aproximação aconteceria.'],
        ['Um mutirão inicial ajudaria a descobrir quem quer participar e quais horários funcionam.', 'Encaminhamento. A última frase sugere um primeiro passo.'],
      ]],
    ],
    choices: [
      ['A. Identifique a frase-núcleo', 'Qual frase apresenta a ideia central do modelo de Fundamentos?', [
        ['Ampliar o horário da biblioteca ajudaria quem estuda à noite a retirar livros.', 'Isso. A frase apresenta a proposta e o benefício que o parágrafo desenvolve.'],
        ['A biblioteca fecha às 18h, meia hora antes de começar a primeira aula noturna.', 'Esse é um fato de apoio. Procure a frase que apresenta a proposta e seu benefício.'],
      ]],
      ['B. Separe tema e ideia central', 'Qual par descreve o modelo de Fundamentos?', [
        ['Tema: horário da aula. Ideia central: há aulas à noite.', 'O horário da aula é um detalhe. Procure a proposta de mudança e seu efeito.'],
        ['Tema: horário da biblioteca. Ideia central: ampliar o atendimento ajuda a turma da noite a retirar livros.', 'Isso. O tema indica o assunto e a ideia central mostra o ponto desenvolvido.'],
      ]],
      ['Escolha um detalhe de apoio', 'Qual fato ajuda a defender a instalação de um bebedouro na praça?', [
        ['A placa da praça foi pintada recentemente.', 'A pintura não explica uma necessidade de água.'],
        ['Quem usa a pista de caminhada precisa sair da praça para encher a garrafa.', 'Isso. O fato explica quem usaria o bebedouro e por quê.'],
      ]],
      ['D. Encontre a frase irrelevante', 'Leia o parágrafo e escolha a frase que pode sair sem prejudicar a proposta.', [
        ['A feira deveria ter uma placa com os horários na entrada.', 'Essa frase apresenta a proposta.'],
        ['A praça recebeu um novo nome há dez anos.', 'Isso. O nome da praça não explica a utilidade da placa.'],
        ['Assim, quem chega cedo saberia quando as bancas começam a atender.', 'Essa frase explica o benefício da placa.'],
      ]],
    ],
    ordering: [
      'Uma cobertura ajudaria quem espera pelo transporte na rodoviária em dias de chuva.',
      'Há um espaço livre ao lado da entrada.',
      'O ponto de embarque não tem abrigo.',
      'Uma cobertura nesse espaço permitiria esperar sem se molhar.',
    ],
    orderNote: 'Apresente a proposta primeiro e use os dois fatos em qualquer ordem. Deixe a última frase para depois da apresentação do local, assim “nesse espaço” fica claro.',
    prompts: {
      teen: 'Escreva ao grêmio propondo abrir uma sala tranquila no intervalo. O pátio fica lotado e a biblioteca fecha nesse horário. Explique como a sala ajudaria os estudantes.',
      adult: 'Escreva ao conselho do condomínio propondo um mural perto do elevador. Hoje, os avisos são enviados apenas por um grupo de mensagens e alguns moradores não os recebem. Explique a utilidade do mural.',
    },
    fields: ['Frase-núcleo', 'Primeira frase de apoio', 'Segunda frase de apoio', 'Exemplo concreto', 'Frase de encerramento'],
    weak: 'O centro comunitário deveria emprestar guarda-chuvas. Isso seria bom.',
    expansionFacts: 'O ponto de ônibus fica a cinco minutos do centro. Algumas pessoas chegam sem proteção para chuva. O centro recebeu dez guarda-chuvas de doação.',
    improved: 'O centro comunitário pode emprestar os guarda-chuvas que recebeu de doação. Assim, quem estiver sem proteção poderá chegar ao ponto de ônibus sem se molhar. Um cesto perto da saída facilitaria a retirada.',
    checklist: ['Consigo identificar a ideia central do parágrafo.', 'Meus detalhes sustentam a ideia, e o texto explica essa relação.', 'A ordem ajuda o leitor a seguir o raciocínio até o fim.'],
    transfer: {
      teen: 'Escreva um parágrafo à equipe da feira escolar propondo um balcão de credenciamento na entrada principal. Os visitantes têm chegado por dois corredores e há voluntários disponíveis perto da entrada. Explique a utilidade da proposta.',
      adult: 'Escreva um parágrafo ao conselho do parque propondo um mapa no portão oeste. O caminho se divide logo após o portão e os banheiros não são visíveis dali. Explique como o mapa ajudaria visitantes de primeira viagem.',
    },
  },
}
