import { examGroups, examTasks } from './exam-content.js'

export const getExamTask = id => Object.hasOwn(examTasks, id) ? examTasks[id] : null

export function examIndex(tr, button) {
  return `<article class="page">
    <h1>${tr('Preparação para exames de inglês', 'English exam writing')}</h1>
    <p>${tr('Estude a orientação no idioma do site e pratique em inglês com tarefas originais.', 'Read the guidance in your site language and practise in English with original tasks.')}</p>
    ${examGroups.map(group => `<section class="panel">
      <h2>${group.title}</h2>
      ${group.title === 'IELTS' ? `<p>${tr('A prova de escrita tem 60 minutos. A Task 2 tem peso duas vezes maior que a Task 1.', 'The writing test lasts 60 minutes. Task 2 carries twice the weight of Task 1.')}</p>` : ''}
      <ul class="exam-links">${group.tasks.map(id => `<li>
        ${button(`exams/${id}`, `<span lang="en">${examTasks[id].title}</span>`, true)}
        <span>${tr(...examTasks[id].skill)}</span></li>`).join('')}</ul>
      <p class="muted">${tr('Formato oficial', 'Official format')} · ${group.links.map(([name, url]) => `<a href="${url}" lang="en">${name}</a>`).join(' · ')}</p>
    </section>`).join('')}
  </article>`
}

function dataTable(rows) {
  if (!rows) return ''
  const [header, ...body] = rows
  return `<table class="exam-table" lang="en"><thead><tr>${header.map(cell => `<th scope="col">${cell}</th>`).join('')}</tr></thead>
    <tbody>${body.map(([label, ...cells]) => `<tr><th scope="row">${label}</th>${cells.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`
}

function words(text) {
  return (text?.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) ?? []).length
}

function wordStatus(task, value, tr) {
  const count = `${tr('Palavras', 'Words')} · ${words(value)}`
  return task.minimum ? `${count} / ${task.minimum} ${tr('no mínimo', 'minimum')}` : count
}

export function examPage({ id, work, independent, tr, safe, button, stepNav }) {
  const task = getExamTask(id)
  const field = (key, label, showCount = false) => `<label for="exam-${key}">${label}</label>
    <textarea id="exam-${key}" lang="en" data-exam-field="${key}">${safe(work[key])}</textarea>
    ${showCount ? `<p class="muted" data-word-count="${key}">${wordStatus(task, work[key], tr)}</p>` : ''}`
  const prompt = `<p class="exam-prompt" lang="en">${independent ? task.transfer : task.prompt}</p>
    ${dataTable(independent ? task.transferTable : task.table)}`

  return `<article class="page" id="exam-task">
    ${button('exams', tr('Todos os exames', 'All exam tasks'), true)}
    <h1 lang="en">${task.title}</h1>
    ${independent ? `<p>${tr('Prática independente', 'Independent practice')}</p>` : `<p>${tr(...task.guidance)}</p>`}
    ${!independent && !task.sentences ? stepNav([
      ['exam-model', tr('Modelo', 'Model')], ['exam-drafting', tr('Rascunho e revisão', 'Draft and revision')],
    ]) : ''}
    ${task.sentences ? sentencePractice(task, work, independent, tr, safe) : independent ? `<section class="panel">
      ${prompt}${field('transfer', tr('Sua resposta em inglês', 'Your response in English'), true)}
    </section>` : `
      <section class="panel">
        <h2 id="exam-model" tabindex="-1">${tr('Entenda a tarefa', 'Understand the task')}</h2>
        ${prompt}
        <details open><summary>${tr('Leia o modelo', 'Read the model')}</summary><blockquote lang="en">${task.model}</blockquote></details>
        <details><summary>${tr('Observe as escolhas de escrita', 'Notice the writer’s choices')}</summary><p>${tr(...task.notice)}</p></details>
        <label class="model-check"><input type="checkbox" data-exam-field="modelRead" ${work.modelRead ? 'checked' : ''}>
          ${tr('Estudei o modelo', 'I studied the model')}</label>
      </section>
      <section class="panel">
        <h2 id="exam-drafting" tabindex="-1">${tr('Planeje, escreva e revise', 'Plan, write and revise')}</h2>
        <details><summary>${tr('Releia a tarefa', 'Reopen the task')}</summary>${prompt}</details>
        ${field('plan', tr('Seu plano', 'Your plan'))}
        ${field('draft', tr('Primeira versão em inglês', 'First draft in English'), true)}
        <fieldset class="diagnostic-item"><legend>${tr('Lista de revisão', 'Revision checklist')}</legend>
          ${task.check.map((item, i) => `<label><input type="checkbox" data-exam-field="check${i}" ${work[`check${i}`] ? 'checked' : ''}><span>${tr(...item)}</span></label>`).join('')}
        </fieldset>
        ${field('revision', tr('Versão revisada em inglês', 'Revised draft in English'), true)}
        <details><summary>${tr('Compare as versões', 'Compare drafts')}</summary>
          <div class="draft-pair">
            <div><p>${tr('Primeira versão', 'First draft')}</p><div class="draft-copy" lang="en" data-exam-copy="draft">${safe(work.draft)}</div></div>
            <div><p>${tr('Revisão', 'Revision')}</p><div class="draft-copy" lang="en" data-exam-copy="revision">${safe(work.revision)}</div></div>
          </div>
        </details>
        ${field('reflection', tr('Que mudança você fez e como ela ajuda o leitor?', 'What change did you make and how does it help the reader?'))}
      </section>`}
    <p class="muted">${tr('Suas respostas ficam salvas neste navegador.', 'Your responses are saved in this browser.')}</p>
    ${independent ? button(`exams/${id}`, tr('Voltar à lição', 'Return to lesson'), true) :
      button(`exam-practice/${id}`, tr('Praticar com uma nova tarefa →', 'Practise with a fresh task →'))}
  </article>`
}

function sentencePractice(task, work, independent, tr, safe) {
  const items = independent ? [[2, task.sentences[2]]] : task.sentences.slice(0, 2).map((item, index) => [index, item])
  return items.map(([index, item]) => `<section class="panel">
    <h2>${tr('Organize os trechos', 'Arrange the phrases')}</h2>
    <p lang="en">${item.cue}</p>
    <p class="exam-phrases" lang="en">${item.parts.map(part => `<span>${part}</span>`).join('')}</p>
    <form data-exam-sentence="${index}">
      <label for="exam-sentence-${index}">${tr('Sua frase em inglês', 'Your sentence in English')}</label>
      <input class="sentence-answer" id="exam-sentence-${index}" data-exam-field="sentence${index}" lang="en" value="${safe(work[`sentence${index}`])}" required>
      <button type="submit">${tr('Conferir frase', 'Check sentence')}</button>
      <p role="status"></p>
    </form>
  </section>`).join('')
}

const normalise = value => value.toLowerCase().trim().replace(/[,?.!]/g, '').replace(/\s+/g, ' ')

export function bindExam(root, { task, work, tr, persist }) {
  root.addEventListener('input', ({ target }) => {
    const key = target.dataset.examField
    if (!key) return
    work[key] = target.type === 'checkbox' ? target.checked : target.value
    persist()
    const count = root.querySelector(`[data-word-count="${key}"]`)
    if (count) count.textContent = wordStatus(task, work[key], tr)
    const copy = root.querySelector(`[data-exam-copy="${key}"]`)
    if (copy) copy.textContent = work[key]
    const status = target.form?.querySelector('[role="status"]')
    if (status) status.replaceChildren()
  })

  root.querySelectorAll('[data-exam-sentence]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault()
      const item = task.sentences[form.dataset.examSentence]
      const input = form.querySelector('input')
      const status = form.querySelector('[role="status"]')
      if (!input.value.trim()) {
        status.textContent = tr('Escreva uma frase antes de conferir.', 'Write a sentence before checking.')
        return
      }
      const accepted = [item.answer, ...(item.alternatives ?? [])].some(answer => normalise(answer) === normalise(input.value))
      if (!accepted) {
        status.textContent = tr('Tente novamente. Confira o lugar do sujeito e do verbo e use todos os trechos.', 'Try again. Check the subject and verb order and use all the phrases.')
        return
      }
      status.textContent = `${tr('Ordem correta.', 'Correct order.')} ${tr(...item.note)}`
    })
  })
}
