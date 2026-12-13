export const requestEmail = {
  en: {
    id: 'formal-request-email-en',
    level: 'Development',
    title: 'Write a formal request email',
    objective: 'Make a clear, courteous request that the recipient can act on.',
    audience: 'A coordinator at a community museum',
    purpose: 'Ask for a group visit and confirm the arrangements in time.',
    explanation: 'Use a subject line that identifies the request. Name the action you need early, then give the details the recipient needs to respond. If you ask for a reply by a certain date, explain why.',
    facts: 'Fictional scenario. Priya is organising a visit for a local photography club.',
    model: `Subject: Group visit request for 14 May

Dear Museum Visits Team,

I’m writing on behalf of the Northbank Photography Club to ask whether we can book a guided visit for 12 people on 14 May.

We can arrive at either 10 am or 2 pm. Could you confirm which time is available and let me know the group fee?

If possible, please reply by 30 April so we can finalise our transport booking.

Thank you for your help.

Kind regards,
Priya Shah`,
    question: 'What does Priya ask the museum to confirm?',
    options: ['An available time and the group fee', 'Whether she can book transport through the museum', 'Whether the club can visit on 30 April'],
    answer: 0,
    responses: ['Yes. The museum needs to confirm a time on 14 May and the fee.', 'Transport explains why she needs a reply. It is not part of the request to the museum.', '30 April is the reply date. The proposed visit is on 14 May.'],
    hint: 'Look for what comes after “Could you confirm”.',
    craft: {
      question: 'Why does Priya explain the reason for the reply date?',
      options: ['To give the museum context for the deadline', 'To ask the museum to arrange transport', 'To make the email more formal by adding length'],
      answer: 0,
      responses: ['Yes. The reason helps the reader understand why a timely reply matters.', 'The club is responsible for booking transport. The museum only needs to reply.', 'The reason makes the deadline meaningful. Formality does not depend on length.'],
      hint: 'Read the words after “so”. What happens once the club receives a reply?',
    },
    worked: 'The subject line makes the email easy to identify. The first paragraph makes the request and gives the group size. The second provides two workable time slots and asks about the fee. The last body paragraph ties the reply date to a practical need. “Could you confirm” is courteous and still gives the reader a clear action.',
    plan: 'Note the reader, your main request, the details needed for a decision, and the reply date and its reason. Then choose a short subject line.',
    prompts: {
      teen: 'Write to the town library’s events team on behalf of your school debate club. Ask to reserve a room for 10 students on 18 June, after 3:30 pm. Ask whether the room has a projector. You need a reply by 10 June to confirm supervision with your school.',
      adult: 'Write to the training coordinator at a community centre. Ask to book six places on the 18 June first-aid course, and ask whether the fee covers materials. You need a reply by 10 June to arrange cover for your team.',
    },
    examples: {
      teen: '“Could we reserve a room for ten students on 18 June after 3:30 pm? Please also let me know whether the room has a projector.” Each question is easy to answer.',
      adult: '“I’m writing to enquire about booking six places on your 18 June first-aid course.” This opening tells the coordinator what to check before it asks about materials.',
    },
    feedback: 'Read the email as the recipient. Can you identify the action and write a useful reply without asking the sender for information already available in the task?',
    revision: 'Revise one sentence so the recipient can act more easily. Explain what changed in your reflection.',
    checklist: [
      'The subject line and opening identify my request.',
      'I included the relevant dates and group size, and each question is easy to answer.',
      'My tone is courteous, and any reply deadline has a reason.',
    ],
    extension: 'Add a realistic alternative in case the requested date is unavailable, while keeping the main request clear.',
    transfer: 'Write to the community garden coordinator. Your neighbourhood group would like a 30-minute tour for eight people on 9 July. Ask whether they can offer a morning slot and whether the paths are step-free. A reply by 2 July will let you confirm the outing with the group.',
  },
  'pt-BR': {
    id: 'formal-request-email-pt-br',
    level: 'Desenvolvimento',
    title: 'Escreva um e-mail formal de solicitação',
    objective: 'Formule um pedido claro e cordial que o destinatário consiga atender.',
    audience: 'A equipe de agendamento de um centro cultural',
    purpose: 'Solicitar uma visita de grupo e confirmar as condições.',
    explanation: 'O assunto do e-mail deve indicar o pedido. Apresente logo o que você precisa e inclua os dados necessários para a resposta. Se houver prazo, diga para que você precisa da confirmação até aquela data.',
    facts: 'Situação fictícia. Camila está organizando uma visita para um coletivo de fotografia do bairro.',
    model: `Assunto: Solicitação de visita em grupo para 14 de maio

Prezada equipe de agendamento,

Escrevo em nome do Coletivo de Fotografia da Vila para solicitar uma visita mediada para 12 pessoas no dia 14 de maio.

O grupo pode comparecer às 10h ou às 14h. Vocês poderiam confirmar se há disponibilidade em um desses horários e informar o valor da visita?

Se possível, peço que nos respondam até 30 de abril, pois precisamos contratar o transporte do grupo.

Agradeço pela atenção.

Atenciosamente,
Camila Martins`,
    question: 'O que Camila pede à equipe de agendamento?',
    options: ['A confirmação de um horário e o valor da visita', 'A contratação do transporte para o grupo', 'O agendamento da visita para 30 de abril'],
    answer: 0,
    responses: ['Isso. A equipe deve informar um horário disponível em 14 de maio e o valor.', 'O transporte explica a urgência da resposta. O grupo é que vai contratá-lo.', '30 de abril é o prazo para a resposta. A visita está prevista para 14 de maio.'],
    hint: 'Procure o pedido feito depois dos dois horários.',
    craft: {
      question: 'Qual é a função de mencionar o transporte?',
      options: ['Explicar por que a confirmação tem prazo', 'Pedir que o centro cultural providencie um ônibus', 'Alongar o texto para deixá-lo mais formal'],
      answer: 0,
      responses: ['Isso. A equipe entende por que a resposta precisa chegar até aquela data.', 'A contratação é responsabilidade do grupo. À equipe cabe confirmar a visita.', 'O detalhe ajuda a entender o prazo. Um e-mail formal pode ser breve.'],
      hint: 'Releia a parte que começa com “pois”. O que depende da resposta?',
    },
    worked: 'O assunto facilita a identificação do pedido. O primeiro parágrafo informa quem escreve, o que deseja e quantas pessoas vão participar. Em seguida, Camila oferece dois horários e faz uma pergunta direta sobre o valor. Ao justificar o prazo, explica a urgência sem transformar o pedido em cobrança.',
    plan: 'Anote para quem você escreve, o que está pedindo, os dados necessários e o motivo do prazo. Escolha um assunto que ajude a pessoa a localizar seu e-mail.',
    prompts: {
      teen: 'Escreva à biblioteca do bairro em nome do grêmio. Solicite uma sala para 10 estudantes em 18 de junho, depois das 15h30. Pergunte se há projetor. Você precisa de resposta até 10 de junho para combinar com a escola quem vai acompanhar o grupo.',
      adult: 'Escreva à coordenação de um centro comunitário. Solicite seis vagas na oficina de primeiros socorros de 18 de junho e pergunte se a inscrição inclui o material. Você precisa de resposta até 10 de junho para organizar a escala da equipe.',
    },
    examples: {
      teen: '“Gostaríamos de reservar uma sala para dez estudantes em 18 de junho, após as 15h30. A sala dispõe de projetor?” Assim, a biblioteca pode responder a cada parte do pedido.',
      adult: '“Escrevo para consultar a disponibilidade de seis vagas na oficina de primeiros socorros de 18 de junho.” A coordenação já sabe qual turma e quantas vagas verificar.',
    },
    feedback: 'Leia como se você fosse receber o e-mail. Dá para responder ao pedido com os dados que aparecem no texto?',
    revision: 'Revise uma frase para facilitar a resposta. Na reflexão, explique o efeito da mudança.',
    checklist: [
      'O assunto e a abertura indicam o pedido.',
      'Incluí as datas e o tamanho do grupo. Cada pergunta está formulada com clareza.',
      'Usei um tom cordial e expliquei o motivo do prazo.',
    ],
    extension: 'Acrescente uma alternativa viável caso a data solicitada não esteja disponível, mantendo o pedido principal em destaque.',
    transfer: 'Escreva à coordenação da horta comunitária. Uma associação do bairro quer agendar uma visita de 30 minutos para oito pessoas em 9 de julho. Pergunte se há horário pela manhã e se é possível fazer o percurso sem passar por degraus. Uma resposta até 2 de julho permitirá confirmar a atividade com o grupo.',
  },
}
