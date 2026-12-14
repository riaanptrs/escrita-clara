import { genreGuides } from './genre-guides.js'

const structures = {
  sentence: [
    ['Primeira ideia', 'First idea', 'Identifique o fato ou a condição que precisa ser explicado.', 'Identify the fact or condition the reader needs to know.'],
    ['Ligação', 'Link', 'Escolha um conector que expresse causa, contraste ou condição.', 'Choose a connector that signals a reason, contrast or condition.'],
    ['Segunda ideia', 'Second idea', 'Mostre o resultado, a diferença ou a consequência possível.', 'State the result, the contrast or what could happen.'],
  ],
  paragraph: [
    ['Frase-núcleo', 'Main point', 'Apresente a ideia que o parágrafo vai desenvolver.', 'State the point that the paragraph will develop.'],
    ['Apoio e explicação', 'Support and explanation', 'Use um fato ou exemplo e explique como ele sustenta a ideia.', 'Give a fact or example and explain how it supports the point.'],
    ['Fechamento, quando útil', 'Closing, when useful', 'Indique uma consequência ou um próximo passo, se isso ajudar o leitor.', 'Name a consequence or next step if it helps the reader.'],
  ],
  'paragraph-intermediate': [
    ['Contexto', 'Context', 'Comece com um fato que situe a proposta.', 'Open with a fact that puts the proposal in context.'],
    ['Frase-núcleo', 'Main point', 'Apresente a proposta depois do contexto.', 'State the proposal after establishing the context.'],
    ['Desenvolvimento e encaminhamento', 'Development and next step', 'Explique o benefício concreto e proponha como testar a ideia.', 'Explain the concrete benefit and suggest how to test the idea.'],
  ],
  text: [
    ['Abertura', 'Opening', 'Informe a mudança principal que afeta quem lê.', 'Announce the main change that affects the reader.'],
    ['Explicação', 'Explanation', 'Apresente a causa e as informações necessárias para entender a mudança.', 'Explain the reason and give the information needed to understand the change.'],
    ['Orientação', 'Instruction', 'Indique o que fazer, quando e, se for relevante, onde.', 'Tell the reader what to do, when and, where relevant, where.'],
  ],
  practical: [
    ['Assunto e saudação', 'Subject and greeting', 'Identifique o pedido e dirija-se ao destinatário de forma cordial.', 'Identify the request and address the recipient courteously.'],
    ['Pedido e detalhes', 'Request and details', 'Diga o que precisa e dê datas, quantidades e perguntas que a pessoa possa responder.', 'Ask for what you need and include dates, quantities and questions the reader can answer.'],
    ['Prazo e despedida', 'Reply date and closing', 'Explique o prazo, agradeça e assine.', 'Explain the reply date, thank the reader and sign off.'],
  ],
  complaint: [
    ['Abertura', 'Opening', 'Identifique o serviço ou a compra e diga por que está escrevendo.', 'Identify the service or purchase and say why you are writing.'],
    ['Relato verificável', 'Verifiable account', 'Descreva o problema observado e indique um comprovante ou outro detalhe verificável.', 'Describe what happened and give a receipt or another detail the reader can verify.'],
    ['Solução e despedida', 'Remedy and closing', 'Peça uma solução específica e combine o próximo passo em tom respeitoso.', 'Ask for a specific remedy and say what should happen next in a courteous tone.'],
  ],
  review: [
    ['Título e abertura', 'Title and opening', 'Apresente a experiência ou obra e dê só o contexto necessário para quem lê.', 'Name the experience or work and give the reader just enough context.'],
    ['Avaliação com exemplos', 'Evaluation with examples', 'Explique o efeito de um ponto forte e de uma limitação.', 'Explain the effect of a strength and a limitation.'],
    ['Recomendação', 'Recommendation', 'Diga para quem a experiência vale a pena e em que condições.', 'Say who would benefit and under what conditions.'],
  ],
  article: [
    ['Título e abertura', 'Headline and opening', 'Apresente o debate e mostre por que ele importa ao público indicado.', 'Frame the issue and show why it matters to the intended readers.'],
    ['Posição e argumentos', 'Position and reasons', 'Defenda seu ponto com exemplos e responda a uma preocupação de quem discorda.', 'Support your point with examples and address a concern readers might raise.'],
    ['Encerramento', 'Closing', 'Conclua com uma avaliação, recomendação ou convite ligado ao debate.', 'Close with a judgement, recommendation or invitation that follows from the argument.'],
  ],
  'ielts-academic': [
    ['Introdução', 'Introduction', 'Diga o que o material visual mostra, com suas palavras.', 'Paraphrase what the visual shows.'],
    ['Visão geral', 'Overview', 'Resuma os padrões ou mudanças mais importantes.', 'Summarise the most important patterns or changes.'],
    ['Parágrafos de detalhes', 'Detail paragraphs', 'Agrupe e compare informações, usando números para apoiar os pontos principais.', 'Group and compare information, using figures to support key points.'],
  ],
  'ielts-letter': [
    ['Saudação e motivo', 'Greeting and purpose', 'Use o tratamento adequado e indique por que está escrevendo.', 'Use a suitable greeting and make your purpose clear.'],
    ['Corpo da carta', 'Body', 'Responda a todos os pontos do enunciado com detalhes relevantes.', 'Cover all the task bullets with relevant detail.'],
    ['Encerramento', 'Closing', 'Indique o próximo passo, se necessário, e mantenha o tom na despedida.', 'State the next step if needed and keep the register consistent in the closing.'],
  ],
  'ielts-essay': [
    ['Introdução', 'Introduction', 'Delimite a questão e apresente sua posição se o enunciado a pedir.', 'Frame the issue and state your position if the task asks for it.'],
    ['Desenvolvimento', 'Body', 'Responda às partes do enunciado em parágrafos com razões, exemplos e análise.', 'Cover the task in paragraphs that develop reasons, examples and analysis.'],
    ['Conclusão', 'Conclusion', 'Retome a resposta que os argumentos sustentam.', 'Draw the answer supported by your reasoning together.'],
  ],
  'toefl-sentence': [
    ['Palavra interrogativa', 'Question word', 'Where indica que a pergunta é sobre lugar.', 'Where signals that the question asks about a place.'],
    ['Auxiliar e sujeito', 'Auxiliary and subject', 'Na pergunta direta, does vem antes de the bus.', 'In the direct question, does comes before the bus.'],
    ['Verbo principal', 'Main verb', 'Depois de does, use a forma base stop.', 'After does, use the base form stop.'],
  ],
  'toefl-email': [
    ['Abertura', 'Opening', 'Identifique a situação e o motivo do contato.', 'Identify the situation and why you are writing.'],
    ['Pedidos e detalhes', 'Requests and details', 'Responda aos pontos da tarefa e dê ao destinatário informações para agir.', 'Address the task points and give the recipient details they can act on.'],
    ['Despedida', 'Closing', 'Agradeça e encerre de acordo com sua relação com o destinatário.', 'Thank the reader and close in a tone appropriate for your relationship.'],
  ],
  'toefl-discussion': [
    ['Posição', 'Position', 'Responda diretamente à pergunta da discussão.', 'Answer the discussion question directly.'],
    ['Relação com o debate', 'Connection to the discussion', 'Retome uma contribuição quando ela ajudar a desenvolver sua posição.', 'Engage with a point when it helps develop your position.'],
    ['Contribuição própria', 'Your contribution', 'Acrescente uma razão, um exemplo ou uma condição e explique por que importa.', 'Add a reason, example or condition and explain why it matters.'],
  ],
}

export function modelStructure(id, tr, { locale, intermediate = false, parts: explicitParts } = {}) {
  const guide = genreGuides[id]?.[locale]
  const isEnglish = locale ? locale === 'en' : tr(false, true)
  const parts = explicitParts ?? guide?.structure ?? structures[intermediate ? 'paragraph-intermediate' : id]
    .map(([ptLabel, enLabel, ptText, enText]) => isEnglish ? [enLabel, enText] : [ptLabel, ptText])
  const heading = tr('Estrutura do modelo', 'Model structure')
  const language = locale ?? (isEnglish ? 'en' : 'pt-BR')

  return `<div class="model-structure">
    <p lang="${tr('pt-BR', 'en')}"><strong>${heading}</strong></p>
    <ol lang="${language}">${parts.map(([name, description]) =>
      `<li><strong>${name}</strong><br>${description}</li>`).join('')}</ol>
    ${id === 'toefl-sentence' ? '' : `<p class="muted" lang="${tr('pt-BR', 'en')}">${tr('Use a sequência como guia. Ajuste os parágrafos às instruções e ao conteúdo da tarefa.', 'Use this sequence as a guide. Adapt the paragraphs to the instructions and content of the task.')}</p>`}
  </div>`
}
