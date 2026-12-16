import { pathways, enemReview, pathStep, schoolSelect } from './pathways.js?v=etapas-2'
import { workshops, guideDirectory, homeTitle } from './catalog.js'
import { intermediate } from './intermediate.js'
import { phrases, challenges } from './useful-language.js'
import { connectorPractice } from './connector-practice.js'
import { admissionsLessons } from './admissions-lessons.js'
import { admissionsPage } from './admissions-page.js'
import { evansLessons } from './evans-lessons.js'
import { modelStructure } from './model-structure.js?v=writing-genres-1'
import { genreGuides } from './genre-guides.js'
import { workshopPractice } from './workshop-practice.js'
import { lessons } from './lessons.js'
import { paragraph, text } from './pilot-lessons.js'
import { diagnostics, recommendWorkshop } from './diagnostic.js'
import { paragraphPage, bindParagraph } from './paragraph-module.js?v=model-structure-1'
import { requestEmail } from './practical-lessons.js'
import { essay, article } from './argument-lessons.js'
import { examIndex, examPage, getExamTask, bindExam } from './exam-module.js?v=writing-genres-1'
import { examGroups } from './exam-content.js'
import { complaint, review, proposal } from './genre-lessons.js?v=genre-guide-1'

const workshopRoute = (page, unit) => unit === 'sentence' ? page : `${page}/${unit}`

const app = document.querySelector('#app')
const load = key => {
  try { return JSON.parse(localStorage.getItem(key)) ?? {} }
  catch { return {} }
}
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value))
const savedPrefs = load('ec-preferences')
const prefs = {
  mode: savedPrefs.mode ?? 'school',
  selections: savedPrefs.selections ?? {},
  levels: savedPrefs.levels ?? {},
  ui: document.documentElement.lang,
  context: savedPrefs.context ?? 'teen',
  practiceOverride: savedPrefs.practiceOverride,
  get target() { return this.practiceOverride ?? this.ui },
}
const tr = (pt, en) => prefs.ui === 'en' ? en : pt
const practiceFor = unit => workshopPractice[unit]?.[prefs.target] ?? workshops[unit].lessons[prefs.target].practice
const guideFor = unit => genreGuides[unit]?.[prefs.target] ?? workshops[unit].lessons[prefs.target].genre
const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char])
const language = (id, label, value) => `<label>${label}<select id="${id}" data-pref="${id}">
  <option value="pt-BR" ${value === 'pt-BR' ? 'selected' : ''}>Português (Brasil)</option>
  <option value="en" ${value === 'en' ? 'selected' : ''}>English</option></select></label>`
const button = (route, label, secondary = false) => `<a class="button ${secondary ? 'secondary' : ''}" href="#${route}">${label}</a>`
const workshop = (icon, title, description, action) => `<article class="card"><span class="icon" aria-hidden="true">${icon}</span><h3>${title}</h3><p>${description}</p><div class="actions">${action}</div></article>`
const lessonLink = (route, lesson) => button(route, `<span lang="${prefs.target}">${lesson.title}</span>`, true)
const stepNav = steps => `<nav class="step-nav no-print" aria-label="${tr('Etapas da lição', 'Lesson steps')}">
  <select aria-label="${tr('Ir para a etapa', 'Jump to step')}">
    <option value="">${tr('Ir para a etapa…', 'Jump to step…')}</option>
    ${steps.map(([id, label]) => `<option value="${id}">${label}</option>`).join('')}
  </select>
  ${steps.map(([id, label]) =>
  `<button type="button" class="secondary" data-jump="${id}">${label}</button>`).join('')}</nav>`

const practiceSettings = (withLevel = false) => `<div class="settings">
      ${language('target', tr('Idioma da prática', 'Practice language'), prefs.target)}
      <label>${tr('Contexto', 'Context')}<select data-pref="context">
        <option value="teen" ${prefs.context === 'teen' ? 'selected' : ''}>${tr('Adolescente', 'Teen')}</option>
        <option value="adult" ${prefs.context === 'adult' ? 'selected' : ''}>${tr('Adulto', 'Adult')}</option>
      </select></label>
      ${withLevel ? levelSelect() : ''}
    </div>`

const levels = {
  intermediate: ['Intermediário', 'Intermediate'],
  upper: ['Intermediário superior', 'Upper Intermediate'],
  proficiency: ['Proficiência', 'Proficiency'],
}
const supportLabels = {
  intermediate: ['Com modelo', 'With a model'],
  upper: ['Prática guiada', 'Guided practice'],
  proficiency: ['Desafio', 'Challenge'],
}
const levelName = id => tr(...(prefs.target === 'pt-BR' ? supportLabels : levels)[id])
const currentLevel = () => prefs.levels[prefs.target] ?? 'upper'
const levelSelect = () => `<label>${prefs.target === 'pt-BR' ? tr('Prática de expressões', 'Phrase practice') : tr('Nível de apoio', 'Writing support')}
  <select data-pref="level">
    ${Object.keys(levels).map(value =>
      `<option value="${value}" ${currentLevel() === value ? 'selected' : ''}>${levelName(value)}</option>`).join('')}
  </select></label>`

function usefulLanguage(unit, work, printMode) {
  const level = currentLevel()
  const basic = level === 'intermediate' ? intermediate[unit] : null
  const advanced = level === 'proficiency'
  const offset = advanced ? 4 : 2
  const lang = prefs.target === 'en' ? 0 : 1
  const task = challenges[unit]
  const field = `phrase-${level}`
  const sample = basic ? `<blockquote lang="${prefs.target}">${basic.sample[lang]}</blockquote>` : ''
  const check = basic
    ? tr('Leia em voz alta. Você respondeu a todas as partes do pedido? Confira a letra maiúscula no início e a pontuação no fim de cada frase.', 'Read aloud. Did you answer every part of the task? Check the capital letter at the start and the punctuation at the end of each sentence.')
    : advanced
    ? tr('Que palavra ajusta o tom ou limita uma afirmação? Retire-a e compare o efeito. Mantenha apenas o que melhora a precisão.', 'Which word adjusts the tone or limits a claim? Take it out and compare the effect. Keep it only if it improves precision.')
    : tr('Confira se o leitor entende a ideia principal e a relação entre os detalhes. A expressão combina com o destinatário?', 'Check that the reader can follow the main idea and see how the details fit together. Does the expression suit the reader?')
  return `<section class="panel language-panel">
    <p class="eyebrow">${levelName(level)}</p>
    <h2 id="lesson-language" tabindex="-1">${tr('Expressões úteis', 'Useful language')}</h2>
    <p>${basic
      ? tr('Quem vai ler seu texto? Escolha duas palavras importantes da tarefa. Use uma das expressões abaixo para começar.', 'Who will read your writing? Pick two key words from the task. Use one of the phrases below to get started.')
      : advanced
      ? tr('Compare o efeito das duas versões. Adapte o grau de formalidade e a força da afirmação ao contexto.', 'Compare the effect in each language. Adapt the formality and strength of the claim to the situation.')
      : tr('Pense em quem vai ler e anote duas ideias. Escolha uma expressão e complete as reticências com suas palavras.', 'Picture your reader and jot down two ideas. Choose a phrase and fill in the gaps in your own words.')}</p>
    <div class="phrase-list">${(basic?.rows ?? phrases[unit]).map(row => `<div class="phrase-row">
      <strong>${tr(row[1], row[0])}</strong>
      ${[lang, 1 - lang].map(i => `<span lang="${i ? 'pt-BR' : 'en'}"><small>${i ? 'PT-BR' : 'EN'}</small>${row[offset + i]}</span>`).join('')}
    </div>`).join('')}</div>
    <h3>${tr('Experimente em outro contexto', 'Try it in a new context')}</h3>
    <p lang="${prefs.target}">${basic ? basic.task[lang] : `${task[lang]} ${task[offset + lang]}`}</p>
    ${printMode ? printMode === 'guide'
      ? sample || `<p>${tr('Peça duas versões e discuta qual delas atende melhor ao objetivo e por quê.', 'Ask for two versions and discuss which better serves the purpose and why.')}</p>`
      : '<div class="print-space"></div>'
      : editor(field, tr('Sua tentativa', 'Your response'), work)}
    ${basic && !printMode ? `<details><summary>${tr('Compare com uma resposta possível', 'Compare with one possible answer')}</summary>${sample}</details>` : ''}
    ${printMode ? '' : `<p class="save-note" role="status">${work[field]?.trim() ? tr('Resposta salva neste navegador.', 'Response saved in this browser.') : ''}</p>`}
    <p class="muted">${check}</p>
  </section>`
}

const portuguese = () => prefs.ui === 'pt-BR' && prefs.target === 'pt-BR'
const pathLink = id => `<a href="#lesson/${id}">${workshops[id].lessons['pt-BR'].title}</a>`
function home() {
  const example = currentLevel() === 'intermediate'
    ? intermediate.sentence.sample
    : phrases.sentence[2].slice(currentLevel() === 'upper' ? 2 : 4)
  const sample = lang => `<p lang="${lang}"><small>${lang === 'en' ? 'EN' : 'PT-BR'}</small>${example[lang === 'en' ? 0 : 1].replace(/\b(because|porque|if|se|provided|desde que)\b/i, '<mark>$1</mark>')}</p>`
  const jump = (id, label) => `<button class="secondary" data-jump="${id}-title">${label}</button>`
  return `<section class="hero">
    <div><p class="eyebrow">${tr('Oficina de escrita bilíngue', 'Bilingual writing workshop')}</p>
    <h1>${tr('Escreva com<br><em>mais clareza.</em>', 'Write with<br><em>confidence.</em>')}</h1>
    <p>${portuguese() ? 'Escolha sua etapa escolar, um gênero textual ou uma habilidade e pratique com modelos e revisão guiada.' : tr('Escolha o idioma e o nível de apoio para praticar com exemplos, exercícios e revisão guiada.', 'Choose your language and level to practise with examples, short exercises and guided revision.')}</p>
    <div class="settings">${language('target', tr('Idioma da prática', 'Practice language'), prefs.target)}${portuguese() ? schoolSelect(prefs.mode, prefs.selections) : levelSelect()}</div>
    <div class="actions">${portuguese() ? '<button class="button" data-jump="path-title">Ver minha trilha →</button>' : button('lesson', tr('Começar a escrever →', 'Start writing →'))}
    <a href="#diagnostic">${tr('Por onde começar?', 'Where should I start?')}</a></div></div>
    <div class="notebook">
      <div class="sheet" aria-live="polite">
        <div class="eyebrow">${tr('Expressões úteis', 'Useful language')} · ${levelName(currentLevel())}</div>
        ${sample(prefs.target)}${sample(prefs.target === 'en' ? 'pt-BR' : 'en')}
        <a href="#lesson/sentence/${currentLevel()}">${tr('Praticar esta expressão', 'Practise this phrase')} →</a>
      </div>
      <svg class="pencil" viewBox="0 0 26 240" aria-hidden="true">
        <path fill="#f49c87" d="M2 24V7Q2 1 8 1H18Q24 1 24 7V24Z"/>
        <path fill="#ffd782" d="M2 25H24V202L13 237L2 202Z"/>
        <path fill="#dea04b" d="M17 25H24V202L17 198Z"/>
        <path fill="#fff0b6" d="M2 25H8V198L2 202Z"/>
        <path fill="#f3d0a6" d="M2 202L8 198L13 202L17 198L24 202L13 237Z"/>
        <path fill="#253a34" d="M9 224H17L13 238Z"/>
        <path fill="#b9c7bb" d="M2 17H24V33H2Z"/><path stroke="#66736d" d="M2 20H24M2 30H24"/>
      </svg>
    </div>
  </section>
  ${portuguese() ? pathways(prefs.mode, prefs.selections, pathLink) : ''}
  <div class="catalog">
    <nav class="catalog-tools" aria-label="${tr('Ir para', 'Jump to')}">
      ${jump('foundations',tr('Fundamentos','Foundations'))}
      ${jump('genres',tr('Gêneros','Genres'))}
      ${jump('exams',tr('Provas','Exams'))}
      ${jump('guides',tr('Guias','Guides'))}
      ${jump('resources',tr('Materiais em PDF','PDF resources'))}
    </nav>
    <section class="workshops" aria-labelledby="foundations-title">
      <h2 tabindex="-1" id="foundations-title">${tr('Fundamentos da escrita', 'Writing foundations')}</h2>
      <div class="cards">
        ${workshop('Aa', tr('Frases', 'Sentences'), tr('Expresse relações de causa, contraste e condição.', 'Make cause, contrast and conditions clear.'), lessonLink('lesson', lessons[prefs.target]))}
        ${workshop('¶', tr('Parágrafos', 'Paragraphs'), tr('Desenvolva um ponto com exemplos e explicações.', 'Develop a point with examples and explanation.'), button('paragraph-module', tr('Construção de parágrafos', 'Paragraph writing'), true) + lessonLink('lesson/paragraph', paragraph[prefs.target]))}
        ${workshop('≡', tr('Textos completos', 'Complete texts'), tr('Planeje, escreva e revise para um público real.', 'Plan, write and revise for a real audience.'), lessonLink('lesson/text', text[prefs.target]))}
      </div>
    </section>
    <section class="workshops" aria-labelledby="genres-title">
      <h2 tabindex="-1" id="genres-title">${tr('Gêneros de escrita', 'Writing genres')}</h2>
      <div class="cards">
        ${workshop('✉', tr('Correspondência', 'Correspondence'), tr('Faça pedidos precisos e escreva para um destinatário específico.', 'Make precise requests and write for a specific recipient.'), lessonLink('lesson/practical', requestEmail[prefs.target]) + lessonLink('lesson/complaint', complaint[prefs.target]))}
        ${workshop('§', tr('Redação e artigos', 'Essays and articles'), tr('Defenda uma tese e escreva para públicos diferentes.', 'Defend a position and write for different audiences.'), lessonLink('lesson/essay', essay[prefs.target]) + lessonLink('lesson/article', article[prefs.target]))}
        ${workshop('↗', tr('Resenhas e propostas', 'Reviews and proposals'), tr('Avalie uma experiência e recomende uma ação viável.', 'Evaluate an experience and recommend a feasible action.'), lessonLink('lesson/review', review[prefs.target]) + lessonLink('lesson/proposal', proposal[prefs.target]))}
        ${workshop('±', tr('Discussão e soluções', 'Discussion and solutions'), tr('Compare posições e avalie medidas viáveis.', 'Compare views and evaluate workable solutions.'), lessonLink('lesson/compare-views', evansLessons['compare-views'][prefs.target]) + lessonLink('lesson/problem-solutions', evansLessons['problem-solutions'][prefs.target]))}
        ${workshop('▤', tr('Relatórios e registros', 'Reports and records'), tr('Apresente resultados e organize fatos verificáveis.', 'Summarise findings and record verifiable events.'), lessonLink('lesson/findings-report', evansLessons['findings-report'][prefs.target]) + lessonLink('lesson/incident-account', evansLessons['incident-account'][prefs.target]))}
        ${workshop('↪', tr('Candidaturas e avisos', 'Applications and updates'), tr('Mostre sua experiência ou oriente quem precisa agir.', 'Show relevant experience or tell readers what to do next.'), lessonLink('lesson/application', evansLessons.application[prefs.target]) + lessonLink('lesson/service-update', evansLessons['service-update'][prefs.target]))}
      </div>
    </section>
    <section class="workshops" aria-labelledby="exams-title">
      <h2 tabindex="-1" id="exams-title">${tr('Preparação para provas', 'Exam preparation')}</h2>
      <div class="cards">
        ${workshop('BR', tr('ENEM e vestibulares', 'ENEM and entrance exams'), tr('Pratique redação dissertativo-argumentativa e artigo de opinião em português.', 'Practise Brazilian Portuguese essays and opinion articles.'), `<a class="button secondary" lang="pt-BR" href="#lesson/essay/pt-BR">Redação do ENEM</a>
          <a class="button secondary" lang="pt-BR" href="#lesson/article/pt-BR">Artigo de opinião</a>`)}
        ${workshop('EN', tr('IELTS e TOEFL iBT', 'IELTS and TOEFL iBT'), tr('Pratique as tarefas em inglês, com orientação nos dois idiomas.', 'Practise the tasks in English, with guidance in both languages.'), button('exams', tr('Ver tarefas dos exames', 'Explore exam tasks'), true))}
        ${workshop('↗', tr('Ingresso na universidade', 'University entry'), tr('Prepare-se para provas, análise de textos e candidaturas.', 'Prepare for entrance exams, source analysis and applications.'), button('admissions', tr('Ver guia e lições', 'Explore the guide and lessons'), true))}
      </div>
    </section>
    <section class="workshops" aria-labelledby="resources-title">
      <h2 tabindex="-1" id="resources-title">${tr('Materiais em PDF', 'PDF resources')}</h2>
      <p>${tr('Pratique em inglês e português brasileiro, mesmo sem conexão.', 'Practise in English and Brazilian Portuguese offline.')}</p>
      <div class="actions">
        <a class="button secondary" href="resources/Intermediate-EN-PT.pdf" download>↓ ${tr('Exercícios com respostas · 21 páginas', 'Intermediate with answers · 21 pages')}</a>
        <a class="button secondary" href="resources/Useful-Language-Three-Levels-EN-PT.pdf" download>↓ ${tr('Expressões úteis para praticar · 18 páginas', 'Useful language at all three levels · 18 pages')}</a>
      </div>
    </section>
    ${guideDirectory(prefs.ui)}
  </div>`
}

function modelQuestion(question, work, field, title) {
  const heading = title ? `<h3 lang="${prefs.ui}">${title}</h3>` : ''
  return `<div data-question="${field}" lang="${prefs.target}">
    ${heading}<p>${question.question}</p>
    <div class="options">${question.options.map((option, index) => `<button type="button" data-option="${index}" aria-pressed="${work[field] === index}">${option}</button>`).join('')}</div>
    <p id="${field === 'choice' ? 'response' : field === 'craftChoice' ? 'craft-response' : field + '-response'}" role="status">${question.responses[work[field]] ?? ''}</p>
    ${question.hint ? `<details><summary lang="${prefs.ui}">${tr('Ver dica', 'Show hint')}</summary><p>${question.hint}</p></details>` : ''}
  </div>`
}

function lessonScaffold(practice, work) {
  return `<section class="panel">
    <h2 id="lesson-controlled" tabindex="-1">${tr('Prática controlada', 'Controlled practice')}</h2>
    <p lang="${prefs.target}">${practice.scenario}</p>
    ${practice.controlled.map((question, index) => modelQuestion(question, work, `controlled-${index}`)).join('')}
  </section>
  <section class="panel">
    <h2 id="lesson-supported" tabindex="-1">${tr('Escreva com apoio', 'Write with support')}</h2>
    <p lang="${prefs.target}">${practice.scenario}</p>
    <p>${practice.instruction ? `<span lang="${prefs.target}">${practice.instruction}</span>` : tr('Use a situação acima. Escreva uma frase para cada etapa antes de abrir o exemplo.', 'Use the situation above. Write one sentence for each step before opening the example.')}</p>
    <ol lang="${prefs.target}">
      ${practice.steps.map(([label, instruction, starter], index) => `<li>
        <p>${instruction}</p>
        <details><summary lang="${prefs.ui}">${tr('Ver início de frase', 'Show sentence starter')}</summary><p>${starter}</p></details>
        ${editor(`supported-${index}`, label, work)}
      </li>`).join('')}
    </ol>
    <details><summary>${tr('Compare com uma resposta possível', 'Compare with one possible response')}</summary>
      <blockquote lang="${prefs.target}">${practice.sample}</blockquote>
      ${practice.check ? `<p lang="${prefs.target}">${practice.check}</p>` : `<p>${tr('Compare a função de cada frase com a sua versão. Volte à sua resposta e esclareça um ponto se necessário.', 'Compare what each sentence does with your version. Return to your response and clarify one point if needed.')}</p>`}
    </details>
  </section>`
}

function genreGuide(unit, printable = false) {
  const guide = guideFor(unit)
  if (!guide) return ''
  const language = guide.language ?? practiceFor(unit).steps.map(([label, , starter]) => [label, starter])
  return `<section class="panel" lang="${prefs.target}">
    <h2 id="lesson-genre" tabindex="-1"><span lang="${guide.title ? prefs.target : prefs.ui}">${guide.title ?? tr('O que é este gênero?', 'What kind of text is this?')}</span></h2>
    <p>${guide.definition}</p>
    ${modelStructure(unit, tr, { locale: prefs.target, parts: guide.structure })}
    ${printable ? '' : `<details><summary lang="${prefs.ui}">${tr('Linguagem útil', 'Useful language')}</summary>`}
    ${printable ? `<h3 lang="${prefs.ui}">${tr('Linguagem útil', 'Useful language')}</h3>` : ''}
    <dl>${language.map(([label, example]) => `<dt><strong>${label}</strong></dt><dd>${example}</dd>`).join('')}</dl>
    ${printable ? '' : '</details>'}
  </section>`
}

function connectorSection(work, printMode) {
  const content = connectorPractice[prefs.target]
  return `<section class="panel" lang="${prefs.target}">
    <h2 id="lesson-connectors" tabindex="-1">${content.title}</h2>
    <p>${content.intro}</p>
    <dl class="connector-reference">${content.rows.map(([relation, forms, example, note]) =>
      `<dt><strong>${relation}</strong> · ${forms}</dt><dd><p>${example}</p><p>${note}</p></dd>`).join('')}</dl>
    <h3 lang="${prefs.ui}">${tr('Escolha e confira', 'Choose and check')}</h3>
    ${content.choices.map((question, index) => printMode
      ? `<p>${question.question}</p><p>${printMode === 'guide' ? question.options[question.answer] + ' · ' + question.responses[question.answer] : question.options.join(' · ')}</p>`
      : modelQuestion(question, work, `connector-choice-${index}`)).join('')}
    <h3 lang="${prefs.ui}">${tr('Reescreva com apoio', 'Rewrite with support')}</h3>
    <p>${content.task}</p>
    ${printMode ? `<p>${content.starter}</p>${printMode === 'guide' ? `<blockquote>${content.sample}</blockquote>` : '<div class="print-space"></div>'}`
      : `<details><summary lang="${prefs.ui}">${tr('Ver início de frase', 'Show sentence starter')}</summary><p>${content.starter}</p></details>
        ${editor('connector-draft', tr('Seu aviso', 'Your update'), work)}
        <details><summary lang="${prefs.ui}">${tr('Compare com uma resposta possível', 'Compare with one possible response')}</summary>
        <blockquote>${content.sample}</blockquote></details>`}
    <p>${content.check}</p>
  </section>`
}

function lessonPage(lesson, work, unit) {
  const practice = practiceFor(unit)
  const step = portuguese() && pathStep(prefs.mode, prefs.selections, unit)
  return `<article class="page">
    <p class="eyebrow">${tr(...workshops[unit].name)} · <span lang="${prefs.target}">${step?.label ?? lesson.level}</span></p>
    <h1 lang="${prefs.target}">${lesson.title}</h1>
    <p lang="${prefs.target}">${lesson.objective}</p>
    ${practiceSettings(true)}
    ${portuguese() && unit === 'essay' ? enemReview(pathLink) : ''}
    ${unit === 'paragraph' ? button('paragraph-module', tr('Abrir módulo de construção de parágrafos', 'Open the paragraph writing module')) : ''}
    ${stepNav([
      ...(guideFor(unit) ? [['lesson-genre', tr('O gênero', 'The genre')]] : []),
      ['lesson-model', tr('Modelo', 'Model')], ['lesson-practice', tr('Prática guiada', 'Guided practice')],
      ['lesson-controlled', tr('Prática controlada', 'Controlled practice')],
      ['lesson-supported', tr('Escrita com apoio', 'Supported writing')],
      ...(unit === 'sentence' ? [['lesson-connectors', tr('Conectores avançados', 'Advanced connectors')]] : []),
      ['lesson-language', tr('Expressões úteis', 'Useful language')],
      ['lesson-draft', tr('Rascunho', 'Draft')], ['lesson-revision', tr('Revisão', 'Revision')],
    ])}
    ${genreGuide(unit)}
    <section class="panel">
      <h2 id="lesson-model" tabindex="-1">${tr('Leia o modelo', 'Read the model')}</h2>
      <div lang="${prefs.target}"><p>${lesson.audience} · ${lesson.purpose}</p><p>${lesson.explanation}</p><p>${lesson.facts}</p>
      ${guideFor(unit) ? '' : modelStructure(unit, tr, { locale: prefs.target })}
      <blockquote>${lesson.model}</blockquote>
        ${lesson.craft ? `<details><summary lang="${prefs.ui}">${tr('Ver anotações do modelo', 'See model annotations')}</summary><p>${lesson.worked}</p></details>` : `<p>${lesson.worked}</p>`}</div>
      <label class="model-check"><input type="checkbox" data-field="modelRead" ${work.modelRead ? 'checked' : ''}>
        ${tr('Estudei o modelo', 'I studied the model')}</label>
    </section>
    <section class="panel">
      <h2 id="lesson-practice" tabindex="-1">${tr('Pratique com apoio', 'Practise with support')}</h2>
      ${modelQuestion(lesson, work, 'choice', lesson.craft && tr('Entenda o modelo', 'Understand the model'))}
      ${lesson.craft ? modelQuestion(lesson.craft, work, 'craftChoice', tr('Observe as escolhas de escrita', 'Notice the writer’s choices')) : ''}
    </section>
    ${lessonScaffold(practice, work)}
    ${unit === 'sentence' ? connectorSection(work) : ''}
    ${usefulLanguage(unit, work)}
    <section class="panel">
      <h2 id="lesson-draft" tabindex="-1">${tr('Planeje e escreva em uma nova situação', 'Plan and write in a new situation')}</h2>
      ${practice.next ? `<p lang="${prefs.target}">${practice.next}</p>` : ''}
      <p lang="${prefs.target}">${lesson.prompts[prefs.context]}</p>
      ${lesson.plan ? `<p lang="${prefs.target}">${lesson.plan}</p>${editor('plan', tr('Seu plano', 'Your plan'), work)}` : ''}
      ${editor('draft', tr('Primeira versão', 'First draft'), work)}
    </section>
    <section class="panel">
      <h2 id="lesson-revision" tabindex="-1">${tr('Revise seu texto', 'Revise your writing')}</h2>
      <details><summary>${tr('Rever a proposta e o plano', 'Reopen the prompt and plan')}</summary>
      <p lang="${prefs.target}">${lesson.prompts[prefs.context]}</p>
      ${lesson.plan ? `<div class="draft-copy" lang="${prefs.target}" data-plan-copy>${safe(work.plan)}</div>` : ''}</details>
      <details><summary>${tr('Revisão guiada e exemplo', 'Revision guidance and example')}</summary>
      <div lang="${prefs.target}"><p>${lesson.feedback}</p><p>${lesson.examples[prefs.context]}</p><p>${lesson.revision}</p></div></details>
      ${lesson.checklist ? `<fieldset class="diagnostic-item"><legend>${tr('Lista de revisão', 'Revision checklist')}</legend>
        ${lesson.checklist.map((item, index) => `<label lang="${prefs.target}"><input type="checkbox" data-field="check${index}" ${work[`check${index}`] ? 'checked' : ''}><span>${item}</span></label>`).join('')}
      </fieldset>` : ''}
      ${editor('revision', tr('Versão revisada', 'Revised draft'), work)}
      ${editor('reflection', tr('O que mudou e por quê?', 'What changed and why?'), work)}
      <details><summary>${tr('Desafio extra', 'Extension challenge')}</summary><p lang="${prefs.target}">${lesson.extension}</p></details>
      <div class="actions">
        <button type="button" class="secondary" id="compare" aria-expanded="false" aria-controls="comparison">${tr('Comparar versões', 'Compare drafts')}</button>
        ${button(workshopRoute('independent', unit), tr('Prática independente →', 'Independent practice →'))}
      </div>
      <div id="comparison" hidden>
        <div class="draft-pair">
          <div><p>${tr('Primeira versão', 'First draft')}</p><div class="draft-copy" id="original-copy"></div></div>
          <div><p>${tr('Versão revisada', 'Revised draft')}</p><div class="draft-copy" id="revised-copy"></div></div>
        </div>
      </div>
      <p class="muted">${tr('O trabalho fica salvo neste navegador.', 'Your work is saved in this browser.')}</p>
    </section>
    ${lesson.reference ? `<p lang="${prefs.target}"><a href="${lesson.reference}">${lesson.referenceLabel}</a></p>` : ''}
    <div class="actions">
      ${button(workshopRoute('worksheet', unit), tr('Folha de atividades', 'Worksheet'), true)}
      ${button(workshopRoute('guide', unit), tr('Guia docente', 'Teacher guide'), true)}
    </div>
  ${portuguese() ? `<div class="actions no-print"><a href="#trilhas">← Voltar às trilhas</a>
      ${step?.next ? `<span>Próxima oficina · ${pathLink(step.next)}</span>` : ''}</div>` : ''}
  </article>`
}

function editor(field, label, work) {
  return `<label for="${field}">${label}</label><textarea lang="${prefs.target}" id="${field}" data-field="${field}">${safe(work[field])}</textarea>`
}

function independent(lesson, work, unit) {
  return `<article class="page"><h1>${tr('Prática independente', 'Independent practice')}</h1>
    <section class="panel"><p lang="${prefs.target}">${lesson.transfer}</p>
    ${editor('transfer', tr('Seu texto', 'Your writing'), work)}
    ${unit === 'sentence' ? `<h2>${tr('Desafio de conectores', 'Connector challenge')}</h2><p lang="${prefs.target}">${connectorPractice[prefs.target].transfer}</p>
      ${editor('connector-transfer', tr('Sua resposta ao desafio', 'Your challenge response'), work)}` : ''}
    ${button(workshopRoute('progress', unit), tr('Ver meu progresso', 'View my progress'))}</section></article>`
}

function progress(lesson, work, unit) {
  const entries = Object.entries({
    ...Object.fromEntries(practiceFor(unit).steps.map(([label], index) =>
      [`supported-${index}`, `${tr('Escrita com apoio', 'Supported writing')} · ${label}`])),
    ...Object.fromEntries(Object.keys(levels).map(id => [`phrase-${id}`, `${tr('Expressões úteis', 'Useful language')} · ${levelName(id)}`])),
    ...(lesson.plan ? { plan: tr('Plano', 'Plan') } : {}),
    ...(unit === 'sentence' ? { 'connector-draft': tr('Reescrita com conectores', 'Connector rewrite'), 'connector-transfer': tr('Desafio de conectores', 'Connector challenge') } : {}),
    draft: tr('Primeira versão', 'First draft'), revision: tr('Revisão', 'Revision'),
    reflection: tr('Reflexão', 'Reflection'), transfer: tr('Prática independente', 'Independent practice'),
  })
  return `<article class="page"><h1>${tr('Meu progresso', 'My progress')}</h1><section class="panel">
    <nav aria-label="${tr('Progresso por oficina', 'Progress by workshop')}">
      ${Object.entries(workshops).map(([id, workshop]) => `<a href="#${workshopRoute('progress', id)}" ${id === unit ? 'aria-current="page"' : ''}>${tr(...workshop.name)}</a>`).join('')}
    </nav>
    <h2 lang="${prefs.target}">${lesson.title}</h2>
    <p>${tr('Idioma e contexto da prática', 'Practice language and context')} · ${prefs.target === 'en' ? 'English' : 'Português (Brasil)'} · ${prefs.context === 'teen' ? tr('Adolescente', 'Teen') : tr('Adulto', 'Adult')}</p>
    ${lesson.craft ? `<p>${tr('Perguntas sobre o modelo respondidas', 'Model questions answered')} · ${[work.choice, work.craftChoice].filter(Number.isInteger).length}/2</p>` : ''}
    <ul><li>${tr('Modelo estudado', 'Model studied')} · ${work.modelRead ? tr('Salvo', 'Saved') : tr('Pendente', 'Pending')}</li>${entries.map(([key, label]) => `<li>${label} · ${work[key]?.trim() ? tr('Salvo', 'Saved') : tr('Pendente', 'Pending')}</li>`).join('')}</ul>
    <p>${tr('O registro mostra as etapas realizadas. O texto pode ser exportado para avaliação docente.', 'This records your activity. Export your writing for teacher assessment.')}</p>
    <div class="actions">${button(workshopRoute('lesson', unit), tr('Voltar à lição', 'Return to lesson'), true)}
    ${unit === 'paragraph' ? button('paragraph-module', tr('Ver atividades do módulo', 'View module activities'), true) : ''}
    <button id="export" type="button">${tr('Exportar para revisão', 'Export for review')}</button></div>
  </section></article>`
}

function learningProgress() {
  const savedText = (value, label) => `<li>${label} · ${typeof value === 'string' && value.trim() ? tr('Salvo', 'Saved') : tr('Pendente', 'Pending')}</li>`
  const guidedStatus = work => `<ul class="work-status">
    <li>${tr('Modelo estudado', 'Model studied')} · ${work.modelRead ? tr('Salvo', 'Saved') : tr('Pendente', 'Pending')}</li>
    ${savedText(work.draft, tr('Rascunho', 'Draft'))}
    ${savedText(work.revision, tr('Revisão', 'Revision'))}
    ${savedText(work.transfer, tr('Prática independente', 'Independent practice'))}
  </ul>`
  const paragraphWork = load(`ec-paragraph:${prefs.target}:${prefs.context}`)
  const drafted = Object.entries(paragraphWork).find(([key, value]) => /^sentence[0-4]$/.test(key) && value?.trim())?.[1]
  const entries = Object.entries(workshops).map(([id, workshop]) => {
    const lesson = workshop.lessons[prefs.target]
    const saved = load(`ec-work:${lesson.id}:${prefs.context}`)
    const responses = Object.keys(levels).filter(level => saved[`phrase-${level}`]?.trim())
    return `<li><h3 lang="${prefs.target}">${lesson.title}</h3>
      ${guidedStatus(saved)}
      ${responses.length ? `<p>${tr('Expressões salvas', 'Saved phrase practice')} · ${responses.map(level =>
        `<a href="#lesson/${id}/${level}">${levelName(level)}</a>`).join(' · ')}</p>` : ''}
      <div class="actions">${button(workshopRoute('lesson', id), tr('Abrir lição', 'Open lesson'), true)}
      ${button(workshopRoute('progress', id), tr('Ver etapas e exportar', 'View steps and export'), true)}</div></li>`
  })
  return `<article class="page">
    <h1>${tr('Meu progresso', 'My progress')}</h1>
    <p>${tr('Veja o que está salvo neste navegador e retome a atividade quando quiser.', 'See what is saved in this browser and pick up where you left off.')}</p>
    ${practiceSettings()}
    <section class="panel"><h2>${tr('Oficinas de escrita', 'Writing workshops')}</h2>
      <ul class="progress-list">
        <li><h3>${tr('Módulo de construção de parágrafos', 'Paragraph writing module')}</h3>
          ${guidedStatus({ ...paragraphWork, draft: drafted, modelRead: paragraphWork.checklist?.modelRead })}
          ${button('paragraph-module', tr('Abrir módulo', 'Open module'), true)}</li>
        ${entries.join('')}
      </ul>
    </section>
    <section class="panel"><h2>IELTS · TOEFL iBT</h2>
      <ul class="progress-list">${examGroups.flatMap(group => group.tasks).map(id => {
        const task = getExamTask(id)
        const work = load(`ec-exam:${id}`)
        const status = task.sentences
          ? `<ul class="work-status">${savedText(work.sentence0 || work.sentence1, tr('Prática guiada', 'Guided practice'))}
            ${savedText(work.sentence2, tr('Prática independente', 'Independent practice'))}</ul>`
          : guidedStatus(work)
        return `<li><h3 lang="en">${task.title}</h3>${status}
          ${button(`exams/${id}`, tr('Abrir tarefa', 'Open task'), true)}</li>`
      }).join('')}</ul>
    </section>
  </article>`
}

function printPage(lesson, guide, unit) {
  const practice = practiceFor(unit)
  return `<article class="page">
    <h1>${guide ? tr('Guia docente', 'Teacher guide') : tr('Folha de atividades', 'Worksheet')}</h1>
    ${genreGuide(unit, true)}
    <section class="panel" lang="${prefs.target}">
      <h2>${lesson.title}</h2><p>${lesson.objective}</p><p>${lesson.facts}</p>
      ${guideFor(unit) ? '' : modelStructure(unit, tr, { locale: prefs.target })}
      <blockquote>${lesson.model}</blockquote>
      ${[lesson, lesson.craft].filter(Boolean).map(question => `<p>${question.question}</p>
        <p>${guide ? `${question.options[question.answer]} · ${question.responses[question.answer]}` : question.options.join(' · ')}</p>`).join('')}
      <h3 lang="${prefs.ui}">${tr('Prática controlada', 'Controlled practice')}</h3><p>${practice.scenario}</p>
      ${practice.controlled.map(question => `<p>${question.question}</p>
        <p>${guide ? `${question.options[question.answer]} · ${question.responses[question.answer]}` : question.options.join(' · ')}</p>`).join('')}
      <h3 lang="${prefs.ui}">${tr('Escrita com apoio', 'Supported writing')}</h3>
      ${guide ? `<blockquote>${practice.sample}</blockquote>` : `<ol>${practice.steps.map(([label, instruction, starter]) =>
        `<li><p><strong>${label}</strong> · ${instruction}</p><p>${starter} __________________________</p></li>`).join('')}</ol>`}
      ${guide ? `<p>${lesson.worked}</p><p>${lesson.examples[prefs.context]}</p><p>${lesson.feedback}</p>` :
        `<p>${lesson.prompts[prefs.context]}</p>${lesson.plan ? `<p>${lesson.plan}</p><div class="print-space plan-space"></div>` : ''}<div class="print-space"></div><p>${lesson.revision}</p><div class="print-space"></div>`}
      ${lesson.checklist ? `<ul>${lesson.checklist.map(item => `<li>${item}</li>`).join('')}</ul>` : ''}
    </section>
    ${usefulLanguage(unit, null, guide ? 'guide' : 'worksheet')}
    ${unit === 'sentence' ? connectorSection(null, guide ? 'guide' : 'worksheet') : ''}
    <div class="actions no-print">${button(workshopRoute('lesson', unit), tr('Voltar à lição', 'Return to lesson'), true)}<button type="button" id="print">${tr('Imprimir em A4', 'Print on A4')}</button></div>
  </article>`
}

function diagnosticPage(state) {
  const diagnostic = diagnostics[prefs.target]
  return `<article class="page">
    <h1>${tr('Encontre seu ponto de partida', 'Find your starting point')}</h1>
    <p>${tr('Escreva um recado curto e responda a três perguntas para receber uma sugestão de oficina.', 'Write a short message and answer three questions to get a workshop recommendation.')}</p>
    ${practiceSettings()}
    <form id="diagnostic-form">
      <section class="panel">
        <h2>${tr('Amostra de escrita', 'Writing sample')}</h2>
        <p lang="${prefs.target}" id="sample-prompt">${diagnostic.prompts[prefs.context]}</p>
        <label for="sample">${tr('Seu recado', 'Your message')}</label>
        <textarea lang="${prefs.target}" id="sample" name="sample" aria-describedby="sample-prompt" required>${safe(state.sample)}</textarea>
        <p class="muted">${tr('Sua amostra fica neste navegador para você retomar e comparar mais tarde. A sugestão usa as respostas às perguntas.', 'Your sample stays in this browser for you to revisit and compare later. The recommendation uses your answers to the questions.')}</p>
      </section>
      <section class="panel">
        <h2>${tr('Três escolhas de escrita', 'Three writing choices')}</h2>
        ${diagnostic.items.map(item => `<fieldset class="diagnostic-item" lang="${prefs.target}">
          <legend>${item.question}</legend>
          ${item.options.map((option, index) => `<label><input type="radio" name="${item.unit}" value="${index}" ${state.answers?.[item.unit] === index ? 'checked' : ''} required><span>${option}</span></label>`).join('')}
        </fieldset>`).join('')}
        <button type="submit">${tr('Ver oficina sugerida', 'See recommended workshop')}</button>
      </section>
    </form>
    <section id="diagnostic-result" tabindex="-1" class="panel" ${state.submitted ? '' : 'hidden'}>
      ${state.submitted ? diagnosticResult(diagnostic, state.answers) : ''}
    </section>
  </article>`
}

function diagnosticResult(diagnostic, answers) {
  const firstMiss = recommendWorkshop(diagnostic.items, answers)
  const unit = firstMiss?.unit ?? 'text'
  return `<h2>${tr('Ponto de partida sugerido', 'Suggested starting point')}</h2>
    <h3>${tr(...workshops[unit].name)}</h3>
    <p lang="${prefs.target}">${firstMiss?.explanation ?? diagnostic.next}</p>
    <p>${tr('Use esta sugestão como ponto de partida. Você pode escolher qualquer oficina.', 'Use this recommendation as a starting point. You can choose any workshop.')}</p>
    <details><summary>${tr('Rever as três escolhas', 'Review the three choices')}</summary>
      <ul>${diagnostic.items.map(item => `<li><strong>${tr(...workshops[item.unit].name)}</strong> · <span lang="${prefs.target}">${item.explanation}</span></li>`).join('')}</ul>
    </details>
    ${button(workshopRoute('lesson', unit), tr('Abrir oficina sugerida →', 'Open recommended workshop →'))}`
}

function bindDiagnostic(form, state, key) {
  const result = app.querySelector('#diagnostic-result')
  const diagnostic = diagnostics[prefs.target]
  const sample = form.elements.sample

  function readForm() {
    const fields = new FormData(form)
    const answers = Object.fromEntries(diagnostic.items
      .filter(item => fields.has(item.unit))
      .map(item => [item.unit, Number(fields.get(item.unit))]))
    return { sample: sample.value, answers }
  }

  form.addEventListener('input', () => {
    sample.setCustomValidity('')
    Object.assign(state, readForm(), { submitted: false })
    save(key, state)
    result.hidden = true
  })

  form.addEventListener('submit', event => {
    event.preventDefault()
    if (!sample.value.trim()) {
      sample.setCustomValidity(tr('Escreva um recado antes de continuar.', 'Write a message before continuing.'))
      sample.reportValidity()
      return
    }
    Object.assign(state, readForm(), { submitted: true })
    save(key, state)
    result.innerHTML = diagnosticResult(diagnostic, state.answers)
    result.hidden = false
    result.focus()
  })
}

function render() {
  document.documentElement.lang = prefs.ui
  const siteName = tr('Escrita Clara', 'Clear Writing')
  const [route, requestedUnit, requestedLanguage] = location.hash.slice(1).split('/')
  if (route === 'lesson' && Object.hasOwn(workshops, requestedUnit) && (requestedLanguage === 'pt-BR' || requestedLanguage === 'en')) {
    prefs.practiceOverride = requestedLanguage === prefs.ui ? undefined : requestedLanguage
    save('ec-preferences', prefs)
    history.replaceState(null, '', `#${workshopRoute(route, requestedUnit)}`)
  }
  const openPhrase = route === 'lesson' && Object.hasOwn(workshops, requestedUnit) && Object.hasOwn(levels, requestedLanguage)
  if (openPhrase) {
    prefs.levels[prefs.target] = requestedLanguage
    save('ec-preferences', prefs)
    history.replaceState(null, '', `#${workshopRoute(route, requestedUnit)}`)
  }
  const isParagraphModule = route === 'paragraph-module' || route === 'paragraph-independent'
  const unit = isParagraphModule ? 'paragraph' : Object.hasOwn(workshops, requestedUnit) ? requestedUnit : 'sentence'
  const lesson = workshops[unit].lessons[prefs.target]
  document.title = route === 'lesson' ? `${lesson.title} | ${siteName}` : homeTitle[prefs.ui]
  const key = `ec-work:${lesson.id}:${prefs.context}`
  const work = load(key)
  const diagnosticKey = `ec-diagnostic:${prefs.target}:${prefs.context}`
  const diagnosticState = route === 'diagnostic' ? load(diagnosticKey) : null
  const paragraphKey = `ec-paragraph:${prefs.target}:${prefs.context}`
  const paragraphWork = isParagraphModule ? load(paragraphKey) : null
  const renderParagraph = independent => paragraphPage({
    target: prefs.target, context: prefs.context, settings: practiceSettings(),
    work: paragraphWork, tr, safe, button, stepNav, independent,
  })
  const examTask = ['exams', 'exam-practice'].includes(route) ? getExamTask(requestedUnit) : null
  const examKey = `ec-exam:${requestedUnit}`
  const examWork = examTask ? load(examKey) : null
  const renderExam = independent => examTask
    ? examPage({ id: requestedUnit, work: examWork, independent, tr, safe, button, stepNav })
    : examIndex(tr, button)
  const pages = {
    admissions: () => admissionsPage(tr, button),
    'learning-progress': learningProgress,
    exams: () => renderExam(false),
    'exam-practice': () => renderExam(true),
    'paragraph-module': () => renderParagraph(false),
    'paragraph-independent': () => renderParagraph(true),
    diagnostic: () => diagnosticPage(diagnosticState),
    lesson: () => lessonPage(lesson, work, unit), independent: () => independent(lesson, work, unit),
    progress: () => progress(lesson, work, unit), worksheet: () => printPage(lesson, false, unit),
    guide: () => printPage(lesson, true, unit),
  }
  const page = Object.hasOwn(pages, route) ? pages[route]() : home()
  app.innerHTML = `<a class="skip" href="#content">${tr('Ir para o conteúdo', 'Skip to content')}</a>
    <header><div class="bar"><a class="brand" href="#home"><span class="mark" aria-hidden="true">✎</span>${siteName}</a>
    <nav aria-label="${tr('Menu principal', 'Main menu')}">
      <a href="#home" ${!Object.hasOwn(pages, route) ? 'aria-current="page"' : ''}>${tr('Oficinas', 'Workshops')}</a>
      <a href="#exams" ${route === 'exams' || route === 'exam-practice' ? 'aria-current="page"' : ''}>IELTS · TOEFL</a>
      <a href="#learning-progress" ${route === 'learning-progress' || route === 'progress' ? 'aria-current="page"' : ''}>${tr('Meu progresso', 'My progress')}</a></nav>
    ${language('ui', tr('Idioma do site', 'Site language'), prefs.ui)}</div></header>
    <main id="content" tabindex="-1">${page}</main>
    <footer>${siteName} · <a href="${tr('en.html','./')}" lang="${tr('en','pt-BR')}">${tr('English writing workshops','Oficinas em português')}</a></footer>`

  const examRoot = app.querySelector('#exam-task')
  if (examRoot) bindExam(examRoot, {
    task: examTask, work: examWork, tr, persist: () => save(examKey, examWork),
  })

  const paragraphRoot = app.querySelector('#paragraph-module')
  if (paragraphRoot) bindParagraph(paragraphRoot, {
    target: prefs.target, work: paragraphWork, tr,
    persist: () => save(paragraphKey, paragraphWork),
  })

  function jumpTo(id) {
    const heading = document.getElementById(id)
    heading.focus({ preventScroll: true })
    heading.scrollIntoView({ block: 'start' })
  }
  if (route === 'trilhas' && portuguese()) requestAnimationFrame(() => jumpTo('path-title'))
  if (openPhrase) requestAnimationFrame(() => {
    if (document.getElementById('lesson-language')) jumpTo('lesson-language')
  })
  app.querySelectorAll('[data-jump]').forEach(control => {
    control.addEventListener('click', () => jumpTo(control.dataset.jump))
  })
  app.querySelector('.step-nav select')?.addEventListener('change', event => {
    if (event.target.value) jumpTo(event.target.value)
    event.target.value = ''
  })

  app.querySelectorAll('[data-mode], [data-path]').forEach(control => {
    control.addEventListener('click', () => {
      const { mode, path } = control.dataset
      if (mode) prefs.mode = mode
      else prefs.selections[prefs.mode] = Number(path)
      save('ec-preferences', prefs)
      render()
      app.querySelector(mode ? `[data-mode="${mode}"]` : `[data-path="${path}"]`).focus({ preventScroll: true })
      if (!mode && matchMedia('(max-width:760px)').matches) {
        app.querySelector('.pathways .panel').scrollIntoView({ block: 'nearest' })
      }
    })
  })

  const diagnosticForm = app.querySelector('#diagnostic-form')
  if (diagnosticForm) bindDiagnostic(diagnosticForm, diagnosticState, diagnosticKey)

  app.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault()
    document.querySelector('main').focus()
  })
  app.querySelectorAll('[data-pref]').forEach(select => {
    select.addEventListener('change', () => {
      const field = select.dataset.pref
      if (field === 'ui') {
        prefs.ui = select.value
        prefs.practiceOverride = undefined
      } else if (field === 'target') {
        prefs.practiceOverride = select.value === prefs.ui ? undefined : select.value
      } else if (field === 'school') {
        prefs.mode = 'school'
        prefs.selections.school = Number(select.value)
      } else if (field === 'level') {
        prefs.levels[prefs.target] = select.value
      } else {
        prefs.context = select.value
      }
      save('ec-preferences', prefs)
      if (field === 'ui') {
        location.assign((prefs.ui === 'en' ? 'en.html' : './') + location.hash)
        return
      }
      render()
      app.querySelector(`[data-pref="${field}"]`)?.focus()
    })
  })
  app.querySelectorAll('[data-field]').forEach(input => {
    input.addEventListener('input', () => {
      if (input.dataset.field === 'plan') app.querySelector('[data-plan-copy]').textContent = input.value
      work[input.dataset.field] = input.type === 'checkbox' ? input.checked : input.value
      save(key, work)
      if (input.dataset.field.startsWith('phrase-')) {
        app.querySelector('.save-note').textContent = input.value.trim() ? tr('Resposta salva neste navegador.', 'Response saved in this browser.') : ''
      }
      updateComparison()
    })
  })
  app.querySelectorAll('[data-question]').forEach(group => {
    const field = group.dataset.question
    const question = field === 'choice' ? lesson : field === 'craftChoice' ? lesson.craft :
      field.startsWith('connector-choice-') ? connectorPractice[prefs.target].choices[Number(field.split('-').at(-1))] :
      practiceFor(unit).controlled[Number(field.split('-')[1])]
    const options = group.querySelectorAll('[data-option]')
    options.forEach(option => option.addEventListener('click', () => {
      work[field] = Number(option.dataset.option)
      save(key, work)
      options.forEach(item => item.setAttribute('aria-pressed', item === option))
      group.querySelector('[role="status"]').textContent = question.responses[work[field]]
    }))
  })
  const comparison = app.querySelector('#comparison')
  function updateComparison() {
    if (!comparison) return
    const empty = tr('Sem texto', 'No writing yet')
    comparison.querySelector('#original-copy').textContent = work.draft || empty
    comparison.querySelector('#revised-copy').textContent = work.revision || empty
  }
  app.querySelector('#compare')?.addEventListener('click', event => {
    comparison.hidden = !comparison.hidden
    event.currentTarget.setAttribute('aria-expanded', !comparison.hidden)
    updateComparison()
  })
  app.querySelector('#print')?.addEventListener('click', () => window.print())
  app.querySelector('#export')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ lesson: lesson.id, context: prefs.context, ...work }, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${lesson.id}-${prefs.context}.json`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  })
}

window.addEventListener('hashchange', () => {
  render()
  app.querySelector('main').focus()
  window.scrollTo(0, 0)
})
render()
