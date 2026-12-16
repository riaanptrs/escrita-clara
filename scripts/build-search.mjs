// Generate plain HTML from public lesson content only. Run with Node 22+.
import { mkdirSync, writeFileSync } from 'node:fs'
import { workshops, pagePath, homeTitle, guideDirectory } from '../catalog.js'
import { intermediate } from '../intermediate.js'

const base = 'https://riaanptrs.github.io/escrita-clara/'
const urls = []
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
for (const dir of ['guides', 'guias']) mkdirSync(dir, { recursive: true })

for (const lang of ['pt-BR', 'en']) {
  const en = lang === 'en'
  const tr = (pt, english) => en ? english : pt
  const brand = tr('Escrita Clara', 'Clear Writing')
  const other = tr('en', 'pt-BR')
  const intro = tr(
    'Pratique redação em português e inglês com 18 oficinas, modelos de texto, expressões bilíngues e exercícios por etapa escolar, gênero textual e habilidade.',
    'Practise writing in English and Brazilian Portuguese with 18 workshops, model texts, bilingual phrases and exercises from Intermediate to Proficiency.')
  for (const id of [null, ...Object.keys(workshops)]) {
    const lesson = workshops[id]?.lessons[lang]
    const path = pagePath(lang, id)
    const url = base + path
    const prefix = id ? '../' : ''
    const home = prefix + (pagePath(lang) || './')
    const title = id ? `${lesson.title} | ${brand}` : homeTitle[lang]
    const description = id ? lesson.objective + tr(' Veja um modelo comentado e pratique com um exercício.', ' Study a worked example and try a writing exercise.') : intro
    const schema = {
      '@context': 'https://schema.org',
      '@type': id ? 'LearningResource' : 'WebSite',
      name: id ? lesson.title : brand, inLanguage: lang, url, description,
      ...(id ? { learningResourceType: tr('Guia de escrita', 'Writing guide'), teaches: lesson.objective } : {}),
    }
    const header = `<header><div class="bar"><a class="brand" href="${home}">${brand}</a>
      <a hreflang="${other}" lang="${other}" href="${prefix}${pagePath(other,id) || './'}">${tr('English', 'Português (Brasil)')}</a></div></header>`
    const content = id ? `<main><article class="page guide-page">
      <p class="eyebrow">${tr('Guia de escrita', 'Writing guide')}</p>
      <h1>${escape(lesson.title)}</h1>
      <p>${escape(lesson.objective)}</p><p>${escape(lesson.explanation)}</p>
      <section class="panel"><h2>${tr('Modelo comentado', 'Worked example')}</h2>
      <p>${escape(lesson.facts)}</p><blockquote>${escape(lesson.model)}</blockquote><p>${escape(lesson.worked)}</p></section>
      <section class="panel"><h2>${tr('Agora é sua vez', 'Try it yourself')}</h2>
      <p>${escape(intermediate[id].task[en ? 0 : 1])}</p>
      <details><summary>${tr('Ver uma resposta possível', 'Show a possible answer')}</summary>
      <blockquote>${escape(intermediate[id].sample[en ? 0 : 1])}</blockquote></details></section>
      <div class="actions"><a class="button" href="${home}#lesson/${id}/${lang}">${tr('Abrir oficina interativa', 'Open interactive workshop')} →</a>
      <a href="${home}">${tr('Todas as oficinas', 'All workshops')}</a></div>
    </article></main>` : `<main><div class="catalog">
      <h1>${tr('Oficinas de redação em português e inglês', 'Writing workshops in English and Brazilian Portuguese')}</h1>
      <p>${intro}</p>
      <p>${tr('Aprenda a organizar parágrafos, escrever e-mails e revisar redações para o ENEM, o IELTS e o TOEFL.', 'Learn to organise paragraphs, write emails and revise essays for ENEM, IELTS and TOEFL.')}</p>
      ${guideDirectory(lang)}
      <a href="resources/Useful-Language-Three-Levels-EN-PT.pdf">${tr('Expressões úteis para praticar', 'Useful language at all three levels')} (PDF)</a>
    </div></main>`
    const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="pt-BR" href="${base}${pagePath('pt-BR',id)}">
<link rel="alternate" hreflang="en" href="${base}${pagePath('en',id)}">
<link rel="alternate" hreflang="x-default" href="${base}${pagePath('pt-BR',id)}">
<meta property="og:type" content="${id ? 'article' : 'website'}">
<meta property="og:site_name" content="${brand}">
<meta property="og:locale" content="${tr('pt_BR', 'en_GB')}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${url}">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>
<link rel="stylesheet" href="${prefix}styles.css?v=${!id && !en ? 'trilhas-1' : 'guides-1'}">
${id ? '' : '<script type="module" src="app.js?v=trilhas-1"></script>'}
</head>
<body>
<div id="app">${header}${content}</div>
</body>
</html>
`
    writeFileSync(path || 'index.html', html)
    urls.push(url)
  }
}
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`)
