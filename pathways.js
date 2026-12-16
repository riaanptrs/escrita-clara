// Each sequence is a suggested route through existing workshops, not a placement test.
const paths = [
  ['6º e 7º anos', 'Ensino Fundamental', 'Ligue ideias e organize um relato em ordem cronológica.',
    ['sentence', 'paragraph', 'text', 'incident-account'],
    'EF67LP36 · Use conectores para mostrar a sequência dos fatos e retome palavras sem repetir o mesmo nome a cada frase.'],
  ['8º e 9º anos', 'Ensino Fundamental', 'Passe da avaliação de uma obra à defesa de uma opinião.',
    ['paragraph', 'review', 'compare-views', 'article'],
    'EF89LP03 · Antes de escrever sua resenha, leia uma crítica e identifique a opinião do autor e os argumentos que a sustentam.'],
  ['1ª e 2ª séries', 'Ensino Médio', 'Compare posições, analise argumentos e use fontes para defender uma tese.',
    ['article', 'compare-views', 'text-analysis', 'source-synthesis'],
    'EM13LP05 · Compare dois argumentos e explique qual deles tem mais força diante das evidências disponíveis.'],
  ['3ª série', 'Ensino Médio', 'Articule evidências e proponha uma intervenção para um problema social.',
    ['text-analysis', 'source-synthesis', 'problem-solutions', 'essay'],
    'EM13LP05 · Identifique uma possível objeção à sua tese e avalie como responder a ela no desenvolvimento.'],
  ['ENEM e vestibulares', 'Preparação para provas', 'Pratique o artigo de opinião e a redação dissertativo-argumentativa. Confira o gênero exigido em cada prova.',
    ['paragraph', 'article', 'problem-solutions', 'essay']],
  ['Escrita acadêmica e profissional', 'Universidade e trabalho', 'Faça pedidos, apresente resultados e justifique recomendações com evidências.',
    ['practical', 'findings-report', 'source-synthesis', 'proposal']],
]
const stages = ['Fundamentos', 'Desenvolvimento', 'Aprofundamento', 'Domínio']
const groups = {
  school: ['Por etapa escolar', paths.map(([title, context]) => [context + ' · ' + title])],
  genre: ['Por gênero textual', [
    ['Relato e texto explicativo', 'incident-account', 'text'],
    ['Resenha e artigo de opinião', 'review', 'article'],
    ['Dissertação e análise', 'compare-views', 'text-analysis', 'source-synthesis', 'problem-solutions', 'essay'],
    ['E-mail, carta e aviso', 'practical', 'complaint', 'service-update'],
    ['Relatório e proposta', 'findings-report', 'proposal'],
    ['Candidatura e apresentação pessoal', 'application', 'personal-statement'],
  ]],
  skill: ['Por habilidade', [
    ['Conectar ideias e organizar parágrafos', 'sentence', 'paragraph', 'text'],
    ['Relatar fatos e apresentar dados', 'incident-account', 'findings-report'],
    ['Adaptar a linguagem ao leitor', 'practical', 'complaint', 'service-update', 'application', 'personal-statement'],
    ['Interpretar e relacionar fontes', 'review', 'text-analysis', 'source-synthesis'],
    ['Argumentar e comparar opiniões', 'article', 'compare-views', 'essay'],
    ['Propor soluções', 'problem-solutions', 'proposal'],
  ]],
}

export function enemReview(link) {
  return `<details class="enem-review"><summary>ENEM · Revise as cinco competências</summary>
    <ol>${[
      ['Escrita formal', 'Revise a concordância, a pontuação e a escolha de palavras.', 'practical'],
      ['Tema e tipo textual', 'Confira se a tese responde ao recorte do tema e se o repertório ajuda a defendê-la.', 'essay'],
      ['Argumentação', 'Explique como os fatos e exemplos selecionados sustentam seu ponto de vista.', 'source-synthesis'],
      ['Coesão', 'Verifique se cada conector expressa a relação pretendida entre as ideias.', 'sentence'],
      ['Intervenção', 'Indique quem fará o quê, como e para quê. Detalhe a proposta e respeite os direitos humanos.', 'problem-solutions'],
    ].map(([name, prompt, id]) => `<li><strong>${name}</strong> · ${prompt} ${link(id)}</li>`).join('')}</ol></details>`
}

export function pathways(mode, selections, link) {
  const [, options] = groups[mode]
  const index = selections[mode] || 0
  const school = mode === 'school'
  const [title, context, description, sequence, bncc] = paths[index]
  const [label, ...units] = options[index]
  return `<section class="pathways" aria-labelledby="path-title">
    <h2 tabindex="-1" id="path-title">Qual é o seu objetivo de escrita?</h2>
    <div class="actions">${Object.entries(groups).map(([key, [name]]) =>
      `<button data-mode="${key}" aria-pressed="${key === mode}" class="${key === mode ? '' : 'secondary'}">${name}</button>`).join('')}</div>
    <div class="path-grid">
      <div class="path-options">${options.map(([name], i) =>
        `<button class="secondary" data-path="${i}" aria-pressed="${index === i}">${name}</button>`).join('')}</div>
      <div class="panel" aria-live="polite">
        <p class="eyebrow">${school ? context : groups[mode][0]}</p>
        <h3>${school ? title : label}</h3>
        ${school ? `<p>${description}</p>
          <ol class="path-list">${sequence.map((id, i) => `<li><small>${stages[i]}</small>${link(id)}</li>`).join('')}</ol>
          ${bncc ? `<details><summary>BNCC · Sugestão de atividade</summary><p>${bncc}</p></details>` : ''}
          ${sequence.includes('essay') ? enemReview(link) : ''}`
          : `<ul class="path-list">${units.map(id => `<li>${link(id)}</li>`).join('')}</ul>`}
      </div>
    </div>
    <p><strong>Não sabe por onde começar?</strong> <a href="#diagnostic">Faça a avaliação inicial</a> e descubra o que praticar.</p>
  </section>`
}

export function pathStep(mode, selections, unit) {
  const index = selections[mode] || 0
  const [name, ...units] = groups[mode][1][index]
  const school = mode === 'school'
  const sequence = school ? paths[index][3] : units
  const position = sequence.indexOf(unit)
  if (position < 0) return null
  return {
    label: school ? `${paths[index][0]} · ${stages[position]}` : name,
    next: sequence[position + 1],
  }
}

export function schoolSelect(mode, selections) {
  const selected = mode === 'school' ? selections.school ?? 0 : -1
  return `<label class="school-choice">Etapa escolar ou objetivo
    <select data-pref="school">
      ${selected === -1 ? '<option disabled selected>Escolha uma etapa</option>' : ''}
      ${paths.map(([title, context], i) =>
        `<option value="${i}" ${selected === i ? 'selected' : ''}>${i < 4 ? context + ' · ' : ''}${title}</option>`).join('')}
    </select></label>`
}
