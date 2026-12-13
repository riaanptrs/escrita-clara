import { lessons } from './lessons.js'
import { paragraph, text } from './pilot-lessons.js'
import { diagnostics, recommendWorkshop } from './diagnostic.js'
import { paragraphPage, bindParagraph } from './paragraph-module.js'
import { requestEmail } from './practical-lessons.js'
import { essay, article } from './argument-lessons.js'
import { examIndex, examPage, getExamTask, bindExam } from './exam-module.js'

const workshops = {
  sentence: { lessons, name: ['Frases', 'Sentences'] },
  paragraph: { lessons: paragraph, name: ['Parágrafos', 'Paragraphs'] },
  text: { lessons: text, name: ['Textos completos', 'Complete texts'] },
  practical: { lessons: requestEmail, name: ['Escrita prática', 'Practical writing'] },
  essay: { lessons: essay, name: ['Redação argumentativa', 'Argumentative essays'] },
  article: { lessons: article, name: ['Artigos de opinião', 'Opinion articles'] },
}

const workshopRoute = (page, unit) => unit === 'sentence' ? page : `${page}/${unit}`

const app = document.querySelector('#app')
const load = key => {
  try { return JSON.parse(localStorage.getItem(key)) ?? {} }
  catch { return {} }
}
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value))
const savedPrefs = load('ec-preferences')
const prefs = {
  ui: savedPrefs.ui ?? 'pt-BR',
  context: savedPrefs.context ?? 'teen',
  practiceOverride: savedPrefs.practiceOverride,
  get target() { return this.practiceOverride ?? this.ui },
}
const tr = (pt, en) => prefs.ui === 'en' ? en : pt
const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char])
const language = (id, label, value) => `<label>${label}<select id="${id}" data-pref="${id}">
  <option value="pt-BR" ${value === 'pt-BR' ? 'selected' : ''}>Português (Brasil)</option>
  <option value="en" ${value === 'en' ? 'selected' : ''}>English</option></select></label>`
const button = (route, label, secondary = false) => `<a class="button ${secondary ? 'secondary' : ''}" href="#${route}">${label}</a>`
const workshop = (icon, title, description, action) => `<article class="card"><span class="icon" aria-hidden="true">${icon}</span><h3>${title}</h3><p>${description}</p>${action}</article>`

const practiceSettings = () => `<div class="settings">
      ${language('target', tr('Idioma da prática', 'Practice language'), prefs.target)}
      <label>${tr('Contexto', 'Context')}<select data-pref="context">
        <option value="teen" ${prefs.context === 'teen' ? 'selected' : ''}>${tr('Adolescente', 'Teen')}</option>
        <option value="adult" ${prefs.context === 'adult' ? 'selected' : ''}>${tr('Adulto', 'Adult')}</option>
      </select></label>
    </div>`

function home() {
  return `<section class="hero">
    <div><p class="eyebrow">${tr('Oficina de escrita bilíngue', 'Bilingual writing workshop')}</p>
    <h1>${tr('Pense com clareza.<br>Escreva com confiança.', 'Think clearly.<br>Write with confidence.')}</h1>
    <p>${tr('Organize suas ideias, desenvolva argumentos e revise textos com um leitor em mente. Pratique em português ou em inglês.', 'Organise ideas, develop arguments and revise with a reader in mind. Practise in English or Brazilian Portuguese.')}</p>
    <div class="actions">${button('diagnostic', tr('Encontrar meu ponto de partida →', 'Find my starting point →'))}
    ${button('lesson', tr('Começar a escrever', 'Start writing'), true)}</div></div>
    <div class="notebook" aria-hidden="true"><div class="sheet"><small>${tr('CADERNO DE ESCRITA', 'WRITING NOTEBOOK')}</small><strong>${tr('Uma ideia clara', 'One clear idea')}</strong><p>${tr('A biblioteca fica aberta à noite. <span>Assim</span>, mais pessoas podem visitá-la depois do trabalho.', 'The library stays open late, <span>so</span> more people can visit after work.')}</p></div></div>
  </section>
  <section class="workshops"><h2>${tr('Oficinas de escrita', 'Writing workshops')}</h2>
    <div class="cards">
    ${workshop('Aa', tr('Frases', 'Sentences'), tr('Expresse relações de causa, contraste e condição.', 'Make cause, contrast and conditions clear.'), button('lesson', tr('Abrir lição', 'Open lesson'), true))}
    ${workshop('¶', tr('Parágrafos', 'Paragraphs'), tr('Desenvolva um ponto com exemplos e explicações.', 'Develop a point with examples and explanation.'), button('paragraph-module', tr('Abrir módulo', 'Open module'), true))}
    ${workshop('≡', tr('Textos completos', 'Complete texts'), tr('Planeje, escreva e revise para um público real.', 'Plan, write and revise for a real audience.'), button('lesson/text', tr('Abrir lição', 'Open lesson'), true))}
    ${workshop('✉', tr('Escrita prática', 'Practical writing'), tr('Escreva um e-mail formal com um pedido claro.', 'Write a formal email with a clear request.'), button('lesson/practical', tr('Abrir lição', 'Open lesson'), true))}
    ${workshop('§', tr('Redação e artigos', 'Essays and articles'), tr('Defenda uma tese e escreva para públicos diferentes.', 'Defend a position and write for different audiences.'), `<div class="actions">
      ${button('lesson/essay', `<span lang="${prefs.target}">${essay[prefs.target].title}</span>`, true)}
      ${button('lesson/article', `<span lang="${prefs.target}">${article[prefs.target].title}</span>`, true)}
    </div>`)}
    ${workshop('✓', tr('IELTS e TOEFL iBT', 'IELTS and TOEFL iBT'), tr('Pratique os formatos de escrita dos exames em inglês.', 'Practise the English writing tasks used in both exams.'), button('exams', tr('Ver tarefas dos exames', 'Explore exam tasks'), true))}
    </div></section>`
}

function modelQuestion(question, work, field, title) {
  const heading = title ? `<h3 lang="${prefs.ui}">${title}</h3>` : ''
  return `<div data-question="${field}" lang="${prefs.target}">
    ${heading}<p>${question.question}</p>
    <div class="options">${question.options.map((option, index) => `<button type="button" data-option="${index}" aria-pressed="${work[field] === index}">${option}</button>`).join('')}</div>
    <p id="${field === 'choice' ? 'response' : 'craft-response'}" role="status">${question.responses[work[field]] ?? ''}</p>
    <details><summary lang="${prefs.ui}">${tr('Ver dica', 'Show hint')}</summary><p>${question.hint}</p></details>
  </div>`
}

function lessonPage(lesson, work, unit) {
  return `<article class="page">
    <p class="eyebrow">${tr(...workshops[unit].name)} · <span lang="${prefs.target}">${lesson.level}</span></p>
    <h1 lang="${prefs.target}">${lesson.title}</h1>
    <p lang="${prefs.target}">${lesson.objective}</p>
    ${practiceSettings()}
    ${unit === 'paragraph' ? button('paragraph-module', tr('Abrir módulo de construção de parágrafos', 'Open the paragraph writing module')) : ''}
    <section class="panel">
      <h2>${tr('Leia o modelo', 'Read the model')}</h2>
      <div lang="${prefs.target}"><p>${lesson.audience} · ${lesson.purpose}</p><p>${lesson.explanation}</p><p>${lesson.facts}</p><blockquote>${lesson.model}</blockquote>
        ${lesson.craft ? `<details><summary lang="${prefs.ui}">${tr('Ver anotações do modelo', 'See model annotations')}</summary><p>${lesson.worked}</p></details>` : `<p>${lesson.worked}</p>`}</div>
    </section>
    <section class="panel">
      <h2>${tr('Pratique com apoio', 'Practise with support')}</h2>
      ${modelQuestion(lesson, work, 'choice', lesson.craft && tr('Entenda o modelo', 'Understand the model'))}
      ${lesson.craft ? modelQuestion(lesson.craft, work, 'craftChoice', tr('Observe as escolhas de escrita', 'Notice the writer’s choices')) : ''}
    </section>
    <section class="panel">
      <h2>${tr('Escreva e revise', 'Write and revise')}</h2>
      <p lang="${prefs.target}">${lesson.prompts[prefs.context]}</p>
      ${lesson.plan ? `<p lang="${prefs.target}">${lesson.plan}</p>${editor('plan', tr('Seu plano', 'Your plan'), work)}` : ''}
      ${editor('draft', tr('Primeira versão', 'First draft'), work)}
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
  </article>`
}

function editor(field, label, work) {
  return `<label for="${field}">${label}</label><textarea lang="${prefs.target}" id="${field}" data-field="${field}">${safe(work[field])}</textarea>`
}

function independent(lesson, work, unit) {
  return `<article class="page"><h1>${tr('Prática independente', 'Independent practice')}</h1>
    <section class="panel"><p lang="${prefs.target}">${lesson.transfer}</p>
    ${editor('transfer', tr('Seu texto', 'Your writing'), work)}
    ${button(workshopRoute('progress', unit), tr('Ver meu progresso', 'View my progress'))}</section></article>`
}

function progress(lesson, work, unit) {
  const entries = Object.entries({
    ...(lesson.plan ? { plan: tr('Plano', 'Plan') } : {}),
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
    <ul>${entries.map(([key, label]) => `<li>${label} · ${work[key]?.trim() ? tr('Salvo', 'Saved') : tr('Pendente', 'Pending')}</li>`).join('')}</ul>
    <p>${tr('O registro mostra as etapas realizadas. O texto pode ser exportado para avaliação docente.', 'This records your activity. Export your writing for teacher assessment.')}</p>
    <div class="actions">${button(workshopRoute('lesson', unit), tr('Voltar à lição', 'Return to lesson'), true)}
    ${unit === 'paragraph' ? button('paragraph-module', tr('Ver atividades do módulo', 'View module activities'), true) : ''}
    <button id="export" type="button">${tr('Exportar para revisão', 'Export for review')}</button></div>
  </section></article>`
}

function printPage(lesson, guide, unit) {
  return `<article class="page">
    <h1>${guide ? tr('Guia docente', 'Teacher guide') : tr('Folha de atividades', 'Worksheet')}</h1>
    <section class="panel" lang="${prefs.target}">
      <h2>${lesson.title}</h2><p>${lesson.objective}</p><p>${lesson.facts}</p><blockquote>${lesson.model}</blockquote>
      ${[lesson, lesson.craft].filter(Boolean).map(question => `<p>${question.question}</p>
        <p>${guide ? `${question.options[question.answer]} · ${question.responses[question.answer]}` : question.options.join(' · ')}</p>`).join('')}
      ${guide ? `<p>${lesson.worked}</p><p>${lesson.examples[prefs.context]}</p><p>${lesson.feedback}</p>` :
        `<p>${lesson.prompts[prefs.context]}</p>${lesson.plan ? `<p>${lesson.plan}</p><div class="print-space plan-space"></div>` : ''}<div class="print-space"></div><p>${lesson.revision}</p><div class="print-space"></div>`}
      ${lesson.checklist ? `<ul>${lesson.checklist.map(item => `<li>${item}</li>`).join('')}</ul>` : ''}
    </section>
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
  document.title = siteName
  const [route, requestedUnit] = location.hash.slice(1).split('/')
  const isParagraphModule = route === 'paragraph-module' || route === 'paragraph-independent'
  const unit = isParagraphModule ? 'paragraph' : Object.hasOwn(workshops, requestedUnit) ? requestedUnit : 'sentence'
  const lesson = workshops[unit].lessons[prefs.target]
  const key = `ec-work:${lesson.id}:${prefs.context}`
  const work = load(key)
  const diagnosticKey = `ec-diagnostic:${prefs.target}:${prefs.context}`
  const diagnosticState = route === 'diagnostic' ? load(diagnosticKey) : null
  const paragraphKey = `ec-paragraph:${prefs.target}:${prefs.context}`
  const paragraphWork = isParagraphModule ? load(paragraphKey) : null
  const renderParagraph = independent => paragraphPage({
    target: prefs.target, context: prefs.context, settings: practiceSettings(),
    work: paragraphWork, tr, safe, button, independent,
  })
  const examTask = ['exams', 'exam-practice'].includes(route) ? getExamTask(requestedUnit) : null
  const examKey = `ec-exam:${requestedUnit}`
  const examWork = examTask ? load(examKey) : null
  const renderExam = independent => examTask
    ? examPage({ id: requestedUnit, work: examWork, independent, tr, safe, button })
    : examIndex(tr, button)
  const pages = {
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
    <nav aria-label="${tr('Menu principal', 'Main menu')}"><a href="#home">${tr('Oficinas', 'Workshops')}</a><a href="#${workshopRoute('progress', unit)}">${tr('Meu progresso', 'My progress')}</a></nav>
    ${language('ui', tr('Idioma do site', 'Site language'), prefs.ui)}</div></header>
    <main id="content" tabindex="-1">${page}</main>
    <footer>${siteName} · ${tr('Português brasileiro e inglês', 'English and Brazilian Portuguese')}</footer>`

  const examRoot = app.querySelector('#exam-task')
  if (examRoot) bindExam(examRoot, {
    task: examTask, work: examWork, tr, persist: () => save(examKey, examWork),
  })

  const paragraphRoot = app.querySelector('#paragraph-module')
  if (paragraphRoot) bindParagraph(paragraphRoot, {
    target: prefs.target, work: paragraphWork, tr,
    persist: () => save(paragraphKey, paragraphWork),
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
      } else {
        prefs.context = select.value
      }
      save('ec-preferences', prefs)
      render()
      app.querySelector(`[data-pref="${field}"]`)?.focus()
    })
  })
  app.querySelectorAll('[data-field]').forEach(input => {
    input.addEventListener('input', () => {
      work[input.dataset.field] = input.type === 'checkbox' ? input.checked : input.value
      save(key, work)
      updateComparison()
    })
  })
  app.querySelectorAll('[data-question]').forEach(group => {
    const field = group.dataset.question
    const question = field === 'choice' ? lesson : lesson.craft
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
