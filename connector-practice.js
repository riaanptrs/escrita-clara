export const connectorPractice = {
  en: {
    title: 'Advanced practice: choose the link that fits',
    intro: 'Start with what the second idea does. Does it give a result, qualify an expectation, add a point, or show a condition? Then choose a form that fits the sentence and the reader. A familiar connector often does the job.',
    rows: [
      ['Reason and result', 'because · as a result · therefore', 'Because the printer failed, we sent a digital copy. The printer failed. As a result, we sent a digital copy.', 'Because introduces the reason. As a result and therefore point to what followed.'],
      ['Concession', 'although · even though · nevertheless', 'Although the room was small, everyone found a seat. The room was small. Nevertheless, everyone found a seat.', 'The second idea goes against what the first leads you to expect. Use a full stop or semicolon between independent clauses before nevertheless.'],
      ['Comparison', 'whereas · by contrast', 'The north entrance has stairs, whereas the east entrance has a ramp.', 'Use this link to show a difference between two facts.'],
      ['Addition and example', 'in addition · for example', 'The new schedule is more flexible. For example, an evening slot is available on Tuesdays.', 'For example illustrates the claim. In addition introduces another point.'],
      ['Condition and purpose', 'provided that · unless · so that', 'We can open the hall, provided that a supervisor is present. We will post directions so that visitors can find it.', 'Provided that states a requirement. Unless introduces an exception. So that states a goal.'],
    ],
    choices: [
      {
        question: 'The room was small, but everyone found a seat. Which revision preserves that unexpected result?',
        options: ['The room was small. Nevertheless, everyone found a seat.', 'The room was small. Therefore, everyone found a seat.'],
        answer: 0,
        responses: ['Yes. Nevertheless marks a result that goes against an expectation.', 'Therefore treats the size as a cause of the seating result. Here the point is the unexpected contrast.'],
      },
      {
        question: 'Which version makes two complete sentences and keeps the cause and effect?',
        options: ['The printer failed, therefore, we sent a digital copy.', 'The printer failed. Therefore, we sent a digital copy.'],
        answer: 1,
        responses: ['Each side can stand alone. Use a full stop or semicolon to separate the clauses here.', 'Yes. The full stop separates the complete ideas, and the comma follows therefore.'],
      },
      {
        question: 'The hall may open only if a supervisor is present. Which sentence preserves that condition?',
        options: ['The hall can open provided that a supervisor is present.', 'The hall can open unless a supervisor is present.'],
        answer: 0,
        responses: ['Yes. Provided that introduces the requirement.', 'Unless means “if not” here. It reverses which situation allows the hall to open.'],
      },
    ],
    task: 'The usual hall is closed. The library room is available only if a supervisor comes. Write a two- or three-sentence update. First acknowledge the obstacle, then explain the alternative and its condition. Use at most two explicit connectors.',
    starter: 'Although the usual hall is closed, … . We can use the library room provided that …',
    sample: 'Although the usual hall is closed, the library has offered us a room. We can use it provided that a supervisor is available.',
    check: 'Name the relationship each connector signals. If a connector only repeats a relationship the sentence already makes clear, try leaving it out.',
    transfer: 'For an extra challenge, write a short update to workshop visitors: rain has closed the courtyard, but an indoor session is possible only if there are enough seats. State the contrast and condition without promising the session will go ahead.',
  },
  'pt-BR': {
    title: 'Prática avançada: escolha o conector pela relação entre as ideias',
    intro: 'Observe o que a segunda ideia faz. Ela apresenta um resultado, contraria uma expectativa, acrescenta um ponto ou indica uma condição? Escolha a construção e a pontuação que ajudam o seu leitor.',
    rows: [
      ['Causa e consequência', 'porque · por isso · portanto', 'Como a impressora falhou, enviamos uma cópia digital. A impressora falhou. Por isso, enviamos uma cópia digital.', 'Porque e como apresentam a causa. Por isso e portanto introduzem uma consequência ou conclusão.'],
      ['Concessão', 'embora · apesar de · ainda assim', 'Embora a sala fosse pequena, todos conseguiram se sentar. A sala era pequena. Ainda assim, todos conseguiram se sentar.', 'O resultado contraria uma expectativa. Compare embora + verbo no subjuntivo e apesar de + nome ou infinitivo.'],
      ['Contraste', 'enquanto · por outro lado', 'A entrada norte tem escadas, enquanto a entrada leste tem rampa.', 'Destaque a diferença entre dois fatos.'],
      ['Adição e exemplo', 'além disso · por exemplo', 'O novo horário é mais flexível. Por exemplo, haverá um turno noturno às terças.', 'Por exemplo ilustra a afirmação. Além disso acrescenta outro ponto.'],
      ['Condição e finalidade', 'desde que · a menos que · para que', 'Podemos abrir o salão, desde que haja supervisão. Vamos colocar uma placa para que os visitantes encontrem a entrada.', 'Desde que indica um requisito. A menos que apresenta uma exceção. Para que apresenta o objetivo.'],
    ],
    choices: [
      {
        question: 'A sala era pequena, mas todos se sentaram. Qual versão mantém a quebra de expectativa?',
        options: ['A sala era pequena. Ainda assim, todos se sentaram.', 'A sala era pequena. Portanto, todos se sentaram.'],
        answer: 0,
        responses: ['Isso. Ainda assim indica que o resultado contrariou a expectativa.', 'Portanto apresenta o resultado como conclusão. Aqui, o tamanho da sala não explica por que todos se sentaram.'],
      },
      {
        question: 'Qual versão separa as orações com um ponto e pontua a consequência?',
        options: ['A impressora falhou por isso, enviamos uma cópia digital.', 'A impressora falhou. Por isso, enviamos uma cópia digital.'],
        answer: 1,
        responses: ['A frase não separa as duas orações antes de por isso. Um ponto é uma solução possível.', 'Isso. O ponto separa as orações e a vírgula destaca por isso.'],
      },
      {
        question: 'O salão só pode abrir se houver supervisão. Qual versão preserva a condição?',
        options: ['Podemos abrir o salão desde que haja supervisão.', 'Podemos abrir o salão a menos que haja supervisão.'],
        answer: 0,
        responses: ['Isso. Desde que introduz o requisito.', 'A menos que introduz uma exceção. Aqui, essa opção inverte a condição.'],
      },
    ],
    task: 'O salão habitual fechou. A biblioteca oferece outra sala, mas só será possível usá-la se houver supervisão. Escreva duas ou três frases para o grupo. Primeiro reconheça o obstáculo, depois indique a alternativa e sua condição. Use no máximo dois conectores explícitos.',
    starter: 'Embora o salão habitual esteja fechado, … . Podemos usar a sala da biblioteca desde que …',
    sample: 'Embora o salão habitual esteja fechado, a biblioteca ofereceu outra sala. Podemos usá-la desde que haja supervisão.',
    check: 'Diga que relação cada conector exprime. Se o próprio texto já torna a relação evidente, experimente retirar o conector.',
    transfer: 'Desafio extra: avise quem vai à oficina que a chuva fechou o pátio, mas a atividade pode ocorrer em uma sala se houver assentos suficientes. Indique o contraste e a condição, sem garantir que o encontro já está confirmado.',
  },
}
