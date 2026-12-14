import { modelStructure } from './model-structure.js'
import { paragraphContent } from './paragraph-content.js'

const initialOrder = [3, 1, 0, 2]
const validOrders = ['0,1,2,3', '0,2,1,3']

export function paragraphPage({ target, context, settings, work, tr, safe, button, stepNav, independent }) {
  const content = paragraphContent[target]
  const field = (key, label, small = false) => `<label for="para-${key}">${label}</label>
    <textarea id="para-${key}" lang="${target}" data-paragraph-field="${key}" ${small ? 'class="short-answer"' : ''}>${safe(work[key])}</textarea>`
  if (independent) {
    return `<article class="page" id="paragraph-module">
      <h1>${tr('Prática independente', 'Independent practice')}</h1>
      <p lang="${target}">${content.title}</p>
      ${settings}
      <section class="panel"><p lang="${target}">${content.transfer[context]}</p>
      ${field('transfer', tr('Seu parágrafo', 'Your paragraph'))}
      <p role="status" data-transfer-status>${transferStatus(work, tr)}</p>
      ${button('paragraph-module', tr('Voltar ao módulo', 'Return to module'), true)}</section>
    </article>`
  }

  return `<article class="page" id="paragraph-module">
    <h1 lang="${target}">${content.title}</h1>
    ${settings}
    ${stepNav([
      ['paragraph-model', tr('Modelos', 'Models')], ['paragraph-practice', tr('Atividades', 'Activities')],
      ['paragraph-drafting', tr('Rascunho', 'Draft')], ['paragraph-revision', tr('Revisão', 'Revision')],
    ])}
    <p class="module-progress" data-paragraph-progress>${progressText(work, content, tr)}</p>
    <section class="panel">
      <h2 id="paragraph-model" tabindex="-1">${tr('Estude os modelos', 'Study the models')}</h2>
      <div lang="${target}"><p>${content.concept}</p>
      ${content.models.map(([level, segments], index) => `<details class="model">
        <summary>${level}</summary>
        ${modelStructure('paragraph', tr, { locale: target, intermediate: index === 1 })}
        <blockquote>${segments.map(([sentence]) => sentence).join(' ')}</blockquote>
        <ol>${segments.map(([sentence, note]) => `<li><strong>${sentence}</strong> ${note}</li>`).join('')}</ol>
      </details>`).join('')}</div>
      <label class="model-check"><input type="checkbox" data-paragraph-checklist="modelRead" ${work.checklist?.modelRead ? 'checked' : ''}>
        ${tr('Estudei os modelos', 'I studied the models')}</label>
    </section>
    <section class="panel">
      <h2 id="paragraph-practice" tabindex="-1">${tr('Identifique as partes do parágrafo', 'Identify parts of a paragraph')}</h2>
      ${content.choices.map(([title, prompt, options], index) => `<fieldset class="diagnostic-item" lang="${target}">
        <legend>${title}</legend><p>${prompt}</p>
        ${options.map(([option], optionIndex) => `<label>
          <input type="radio" name="paragraph-choice-${index}" data-paragraph-choice="${index}" value="${optionIndex}" ${work.choices?.[index] === optionIndex ? 'checked' : ''}>
          <span>${option}</span></label>`).join('')}
        <p role="status" data-choice-feedback="${index}">${options[work.choices?.[index]]?.[1] ?? ''}</p>
      </fieldset>`).join('')}
      ${field('rationale', tr('Por que a frase que você escolheu pode sair?', 'Why can the sentence you chose be removed?'), true)}
    </section>
    <section class="panel">
      <h2>${tr('E. Coloque as frases em ordem', 'E. Put the sentences in order')}</h2>
      <p>${tr('Mova os itens para formar um parágrafo coerente. Há mais de uma ordem possível.', 'Move the items to form a coherent paragraph. More than one order works.')}</p>
      <ol class="paragraph-order" data-paragraph-order>${orderRows(work.order ?? initialOrder, content, target, tr)}</ol>
      <p class="sr-only" role="status" data-move-status></p>
      <button type="button" data-check-order>${tr('Conferir ordem', 'Check order')}</button>
      <p lang="${target}" role="status" data-order-feedback>${work.orderChecked ? orderFeedback(work, content, target) : ''}</p>
    </section>
    <section class="panel">
      <h2 id="paragraph-drafting" tabindex="-1">${tr('C. Construa um parágrafo', 'C. Build a paragraph')}</h2>
      <p lang="${target}">${content.prompts[context]}</p>
      <div lang="${target}">${content.fields.map((label, index) => {
        const starters = target === 'pt-BR'
          ? ['Proponho …', 'Hoje, …', 'Isso importa porque …', 'Por exemplo, …', 'Com essa mudança, …']
          : ['I recommend …', 'At present, …', 'This matters because …', 'For example, …', 'With this change, …']
        return `<details><summary lang="${document.documentElement.lang}">${tr('Ver início de frase', 'Show sentence starter')} · <span lang="${target}">${label}</span></summary><p>${starters[index]}</p></details>
          ${field(`sentence${index}`, label, true)}`
      }).join('')}</div>
    </section>
    <section class="panel">
      <h2>${tr('F. Amplie um parágrafo pouco desenvolvido', 'F. Expand an underdeveloped paragraph')}</h2>
      <blockquote lang="${target}">${content.weak}</blockquote>
      <p lang="${target}">${content.expansionFacts}</p>
      <p>${tr('Acrescente um detalhe e explique como ele sustenta a proposta.', 'Add a detail and explain how it supports the proposal.')}</p>
      ${field('expansion', tr('Sua versão ampliada', 'Your expanded paragraph'))}
      <details>
        <summary>${tr('Compare com um exemplo ampliado', 'Compare with an expanded example')}</summary>
        <div class="draft-pair"><blockquote lang="${target}">${content.weak}</blockquote><blockquote lang="${target}">${content.improved}</blockquote></div>
      </details>
      ${field('modelReflection', tr('Qual mudança no exemplo ajuda o leitor? Explique por quê.', 'Which change in the example helps the reader? Explain why.'), true)}
    </section>
    <section class="panel">
      <h2 id="paragraph-revision" tabindex="-1">${tr('I. Compare e revise seu texto', 'I. Compare and revise your writing')}</h2>
      <div class="draft-pair">
        <div><h3>${tr('Primeira versão', 'First draft')}</h3><div class="draft-copy" lang="${target}" data-paragraph-draft>${safe(firstDraft(work, tr))}</div></div>
        <div>${field('revision', tr('Versão revisada', 'Revised paragraph'))}</div>
      </div>
      <fieldset class="diagnostic-item" lang="${target}"><legend>${tr('Lista de revisão', 'Revision checklist')}</legend>
        ${content.checklist.map((item, index) => `<label><input type="checkbox" data-paragraph-checklist="${index}" ${work.checklist?.[index] ? 'checked' : ''}><span>${item}</span></label>`).join('')}
      </fieldset>
      ${field('reflection', tr('Que mudança você fez e como ela ajuda o leitor?', 'What did you change, and how does it help the reader?'), true)}
      ${button('paragraph-independent', tr('Praticar com uma proposta nova →', 'Practise with a new prompt →'))}
      <p class="muted">${tr('Suas respostas ficam salvas neste navegador.', 'Your answers are saved in this browser.')}</p>
    </section>
  </article>`
}

function firstDraft(work, tr) {
  const sentences = Array.from({ length: 5 }, (_, index) => work[`sentence${index}`]?.trim()).filter(Boolean)
  return sentences.join(' ') || tr('Escreva sua primeira versão na atividade C.', 'Write your first draft in activity C.')
}

function orderRows(order, content, target, tr) {
  return order.map((id, index) => `<li>
    <span lang="${target}">${content.ordering[id]}</span>
    <div class="actions">
      <button type="button" class="secondary" data-move="-1" data-sentence="${id}" ${index === 0 ? 'disabled' : ''}
        aria-label="${tr('Subir frase', 'Move sentence up')} ${index + 1}">↑</button>
      <button type="button" class="secondary" data-move="1" data-sentence="${id}" ${index === order.length - 1 ? 'disabled' : ''}
        aria-label="${tr('Descer frase', 'Move sentence down')} ${index + 1}">↓</button>
    </div></li>`).join('')
}

function orderFeedback(work, content, target) {
  const accepted = validOrders.includes((work.order ?? initialOrder).join(','))
  const prefix = target === 'pt-BR' ? 'Ordem coerente.' : 'Coherent order.'
  const retry = target === 'pt-BR' ? 'Experimente outra ordem.' : 'Try another order.'
  return `${accepted ? prefix : retry} ${content.orderNote}`
}

function transferStatus(work, tr) {
  return work.transfer?.trim() ? tr('Prática independente salva.', 'Independent practice saved.') : tr('Prática independente pendente.', 'Independent practice pending.')
}

function progressText(work, content, tr) {
  const answered = Object.keys(work.choices ?? {}).length
  const ordered = work.orderChecked && validOrders.includes((work.order ?? initialOrder).join(','))
  const ordering = ordered ? tr('Ordem conferida.', 'Order checked.') : tr('Ordenação pendente.', 'Ordering pending.')
  const draft = work.revision?.trim() && work.reflection?.trim() ? tr('Revisão e reflexão salvas.', 'Revision and reflection saved.') : tr('Revisão ou reflexão pendente.', 'Revision or reflection pending.')
  return `${tr('Escolhas respondidas', 'Choices answered')} ${answered}/${content.choices.length} · ${ordering} ${draft} ${transferStatus(work, tr)}`
}

export function bindParagraph(root, { target, work, tr, persist }) {
  const content = paragraphContent[target]
  const list = root.querySelector('[data-paragraph-order]')
  const orderResult = root.querySelector('[data-order-feedback]')
  const updateProgress = () => {
    const progress = root.querySelector('[data-paragraph-progress]')
    if (progress) progress.textContent = progressText(work, content, tr)
  }

  root.addEventListener('input', ({ target: input }) => {
    const { paragraphField, paragraphChoice, paragraphChecklist } = input.dataset
    if (paragraphField) {
      work[paragraphField] = input.value
      if (paragraphField.startsWith('sentence')) root.querySelector('[data-paragraph-draft]').textContent = firstDraft(work, tr)
      if (paragraphField === 'transfer') root.querySelector('[data-transfer-status]').textContent = transferStatus(work, tr)
    } else if (paragraphChoice !== undefined) {
      work.choices ??= {}
      work.choices[paragraphChoice] = Number(input.value)
      root.querySelector(`[data-choice-feedback="${paragraphChoice}"]`).textContent =
        content.choices[paragraphChoice][2][input.value][1]
    } else if (paragraphChecklist !== undefined) {
      work.checklist ??= {}
      work.checklist[paragraphChecklist] = input.checked
    } else {
      return
    }
    persist()
    updateProgress()
  })

  root.addEventListener('click', ({ target: control }) => {
    if (control.hasAttribute('data-check-order')) {
      work.orderChecked = true
      orderResult.textContent = orderFeedback(work, content, target)
      persist()
      updateProgress()
    }
    if (!control.dataset.move) return
    const order = [...(work.order ?? initialOrder)]
    const id = Number(control.dataset.sentence)
    const from = order.indexOf(id)
    const to = from + Number(control.dataset.move)
    if (to < 0 || to >= order.length) return
    order.splice(from, 1)
    order.splice(to, 0, id)
    work.order = order
    work.orderChecked = false
    persist()
    list.innerHTML = orderRows(order, content, target, tr)
    orderResult.textContent = ''
    updateProgress()
    const sameDirection = list.querySelector(`[data-sentence="${id}"][data-move="${control.dataset.move}"]:enabled`)
    const available = list.querySelector(`[data-sentence="${id}"]:enabled`)
    const nextControl = sameDirection ?? available
    nextControl.focus()
    root.querySelector('[data-move-status]').textContent = `${tr('Frase movida para a posição', 'Sentence moved to position')} ${to + 1}`
  })
}
