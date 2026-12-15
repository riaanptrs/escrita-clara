import { admissionsLessons } from './admissions-lessons.js'
import { evansLessons } from './evans-lessons.js'
import { lessons } from './lessons.js'
import { paragraph, text } from './pilot-lessons.js'
import { requestEmail } from './practical-lessons.js'
import { essay, article } from './argument-lessons.js'
import { complaint, review, proposal } from './genre-lessons.js?v=genre-guide-1'

export const workshops = {
  sentence: { lessons, name: ['Frases', 'Sentences'] },
  paragraph: { lessons: paragraph, name: ['Parágrafos', 'Paragraphs'] },
  text: { lessons: text, name: ['Textos completos', 'Complete texts'] },
  practical: { lessons: requestEmail, name: ['Escrita prática', 'Practical writing'] },
  complaint: { lessons: complaint, name: ['Reclamações', 'Complaints'] },
  review: { lessons: review, name: ['Resenhas', 'Reviews'] },
  proposal: { lessons: proposal, name: ['Propostas', 'Proposals'] },
  essay: { lessons: essay, name: ['Redação argumentativa', 'Argumentative essays'] },
  article: { lessons: article, name: ['Artigos de opinião', 'Opinion articles'] },
}

Object.assign(workshops, Object.fromEntries(Object.entries({ ...evansLessons, ...admissionsLessons }).map(([id, lessons]) =>
  [id, { lessons, name: [lessons['pt-BR'].title, lessons.en.title] }])))

export const homeTitle = {
  'pt-BR': 'Escrita Clara | Exercícios de redação em português e inglês',
  en: 'Clear Writing | English and Brazilian Portuguese Writing Practice',
}

const paths = {
  sentence: ['conectores', 'sentence-connectors'],
  paragraph: ['como-escrever-um-paragrafo', 'paragraph-writing'],
  text: ['texto-explicativo', 'short-explanations'],
  practical: ['email-formal', 'formal-request-email'],
  complaint: ['carta-de-reclamacao', 'complaint-letter'],
  review: ['como-escrever-uma-resenha', 'writing-a-review'],
  proposal: ['como-escrever-uma-proposta', 'proposal-writing'],
  essay: ['redacao-enem', 'argumentative-essay'],
  article: ['artigo-de-opiniao', 'opinion-article'],
  'compare-views': ['comparar-pontos-de-vista', 'discussing-two-views'],
  'problem-solutions': ['problemas-e-solucoes', 'problem-solution-essay'],
  'findings-report': ['relatorio-de-resultados', 'findings-report'],
  application: ['email-de-candidatura', 'application-email'],
  'service-update': ['aviso-de-mudanca', 'service-update'],
  'incident-account': ['relato-de-ocorrencia', 'incident-account'],
  'source-synthesis': ['sintese-de-fontes', 'source-synthesis'],
  'text-analysis': ['analise-de-texto', 'text-analysis'],
  'personal-statement': ['declaracao-pessoal', 'personal-statement'],
}

export function pagePath(lang, id) {
  if (!id) return lang === 'en' ? 'en.html' : ''
  return lang === 'en' ? `guides/${paths[id][1]}.html` : `guias/${paths[id][0]}.html`
}

export function guideDirectory(lang) {
  return `<section class="workshops" aria-labelledby="guides-title">
    <h2 id="guides-title" tabindex="-1">${lang === 'en' ? 'Writing guides and examples' : 'Guias de escrita e exemplos'}</h2>
    <ul class="guide-links">${Object.entries(workshops).map(([id, workshop]) =>
      `<li><a href="${pagePath(lang, id)}">${workshop.lessons[lang].title}</a></li>`).join('\n')}</ul>
  </section>`
}
