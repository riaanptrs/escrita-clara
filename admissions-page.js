import { admissionsSystems } from './admissions-content.js'

const skills = [
  ['Entender o enunciado e escolher o gênero', 'Read the prompt and identify the genre', 'lesson/article'],
  ['Organizar frases, parágrafos e textos', 'Build sentences, paragraphs and complete texts', 'paragraph-module'],
  ['Defender uma tese e discutir objeções', 'Defend a thesis and address objections', 'lesson/essay'],
  ['Comparar posições com um critério comum', 'Compare positions using a shared criterion', 'lesson/compare-views'],
  ['Explicar causas e avaliar soluções', 'Explain causes and evaluate solutions', 'lesson/problem-solutions'],
  ['Integrar fontes e qualificar conclusões', 'Integrate sources and qualify conclusions', 'lesson/source-synthesis'],
  ['Analisar evidências em um texto', 'Analyse textual evidence', 'lesson/text-analysis'],
  ['Resumir e comparar dados', 'Summarise and compare data', 'exams/ielts-academic'],
  ['Adaptar registro a público e finalidade', 'Adapt register to audience and purpose', 'lesson/practical'],
  ['Escrever sobre experiência própria e aprendizado', 'Reflect on your experience and learning', 'lesson/personal-statement'],
]

export function admissionsPage(tr, button) {
  return `<article class="page">
    <h1>${tr('Escrita para ingresso na universidade', 'Writing for university entry')}</h1>
    <p>${tr('Encontre a tarefa que você precisa preparar e pratique as habilidades que ajudam a respondê-la.', 'Find the task you need to prepare for and practise the skills it calls for.')}</p>
    <section class="panel">
      <h2>${tr('Escolha o tipo de preparação', 'Choose what to prepare for')}</h2>
      <h3>${tr('Redação em prova', 'Timed exam writing')}</h3>
      <p>${tr('Leia o comando e identifique gênero, público, fontes, tempo e critérios. Uma prova pode pedir uma tese, uma análise de texto ou outro gênero.', 'Read the prompt for genre, audience, sources, time and criteria. A test may ask for an argument, textual analysis, or another genre.')}</p>
      <div class="actions">
        <a class="button secondary" lang="pt-BR" href="#lesson/essay/pt-BR">Redação do ENEM</a>
        <a class="button secondary" lang="pt-BR" href="#lesson/article/pt-BR">Artigo de opinião</a>
        ${button('lesson/source-synthesis', tr('Argumento com fontes', 'Source-based argument'), true)}
        ${button('lesson/text-analysis', tr('Análise de texto', 'Text analysis'), true)}
      </div>
      <h3>${tr('Texto de candidatura', 'Application writing')}</h3>
      <p>${tr('Responda às perguntas da instituição. Use experiências próprias, explique o que aprendeu e respeite as instruções de autoria e revisão.', 'Answer the institution’s questions. Use your own experiences, explain what you learned, and follow its authorship and editing rules.')}</p>
      ${button('lesson/personal-statement', tr('Declaração pessoal', 'Personal statement'), true)}
      <h3>${tr('Comprovação de inglês', 'English language proficiency')}</h3>
      <p>${tr('IELTS e TOEFL podem cumprir requisitos de idioma quando aceitos pela instituição. Confira a modalidade e a pontuação exigida pelo curso.', 'IELTS and TOEFL can meet language requirements when the institution accepts them. Check which test version and scores your programme requires.')}</p>
      ${button('exams', 'IELTS · TOEFL iBT', true)}
    </section>
    <section class="panel">
      <h2>${tr('Habilidades essenciais', 'Essential writing skills')}</h2>
      <ul class="admissions-skills">${skills.map(([pt, en, route]) => `<li><a href="#${route}">${tr(pt, en)}</a></li>`).join('')}</ul>
      <h3>${tr('Planeje e revise antes de entregar', 'Plan and revise before submitting')}</h3>
      <ol>
        <li>${tr('Sublinhe o verbo do comando e anote tudo que o texto deve responder.', 'Underline the task verb and list everything the answer must address.')}</li>
        <li>${tr('Esboce a tese ou o propósito e atribua uma função a cada parágrafo.', 'Outline the thesis or purpose and give each paragraph a job.')}</li>
        <li>${tr('Reserve tempo para conferir o conteúdo, os vínculos entre ideias, as referências e a correção das frases.', 'Set aside time to check task coverage, connections, attribution and sentence accuracy.')}</li>
      </ol>
      <p>${tr('Para simular uma prova, use a prática independente de uma lição com o tempo e as condições do edital atual.', 'For a timed rehearsal, use a lesson’s independent task under the time and conditions in the current exam instructions.')}</p>
    </section>
    <section class="panel">
      <h2>${tr('Exemplos de sistemas de ingresso', 'Examples of admissions systems')}</h2>
      <p>${tr('Use este panorama como ponto de partida. Consulte as regras oficiais do curso, do ano e da modalidade de ingresso para confirmar a tarefa e o idioma exigidos.', 'Use this overview as a starting point. Check the official rules for your programme, year and admissions route to confirm the writing task and language required.')}</p>
      ${admissionsSystems.map(({ name, detail, sources }) => `<details class="model">
        <summary>${tr(...name)}</summary><p>${tr(...detail)}</p>
        <ul>${sources.map(([label, url]) => `<li><a href="${url}">${label}</a></li>`).join('')}</ul>
      </details>`).join('')}
    </section>
    <p><a href="https://github.com/riaanptrs/escrita-clara/blob/main/docs/evans-curriculum-map.md">${tr('Mapa de habilidades a partir de Successful Writing Proficiency', 'Skill map from Successful Writing Proficiency')}</a></p>
  </article>`
}
