# escrita-clara
A bilingual writing workshop for teenagers and adults, with interactive lessons and printable worksheets in English and Brazilian Portuguese.

## Run locally

From the repository root, serve the static files with Python 3:

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

Open port 3000 in your browser. The site uses native browser modules and has no package installation step.

## Pilot workshops

The pilot covers sentence relationships, focused paragraphs, and short explanations in English and Brazilian Portuguese. Each lesson includes a worked model, a guided question, drafting, revision, and a separate independent task. The short-explanation lesson also includes a saved planning step. Teen and adult prompts are available. Drafts stay in the current browser and can be exported as JSON for teacher review. The worksheet and teacher guide print separately in A4 format.

Sentence content lives in `lessons.js`. Paragraph and short-explanation content lives in `pilot-lessons.js` and uses the same lesson fields, with an optional `plan` prompt. `app.js` handles navigation, activity feedback, and browser storage. Work is stored separately by lesson, language, and context.

## Starting-point diagnostic

The homepage links to a bilingual writing diagnostic. Learners save a short writing sample and answer three questions on sentence relationships, paragraph support, and text organisation. The recommendation starts with the first skill that could use practice, or the complete-text workshop if all three choices are correct. The writing sample is available for later comparison and is not automatically scored. Samples and answers stay in the current browser, separately by practice language and context.

## Topic sentences and paragraph writing

Open the expanded paragraph module from the workshop card or the original paragraph lesson. The module includes Foundation and Intermediate annotated models, guided exercises, revision, and a separate independent prompt in each practice language. Module answers and drafts are saved by practice language and context in the current browser.

## Practical writing

The Practical Writing workshop starts with an English and Brazilian Portuguese lesson on formal request emails. It includes an annotated model, separate comprehension and craft questions, teen and adult prompts, and a saved plan and revision checklist. The independent prompt, worksheet, and teacher guide are available from the lesson.

**Curriculum follow-up:** When the lower-proficiency writing books arrive, review the level and scaffolding of the formal email lesson in both languages. Check whether learners first need shorter lessons on writing a subject line, turning a need into a polite request, and giving a reply deadline. Use original examples and review any proposed CEFR alignment separately.

## Essays and opinion articles

Open **Essays and articles** from the homepage. Brazilian Portuguese practice includes an original ENEM-style argumentative essay and a vestibular-style opinion article with a defined audience and publication. The ENEM checklist covers the five competencies as a self-review aid. The article is a genre simulation and does not claim alignment with a specific exam board. English lessons provide general argumentative essay and opinion article practice with their own models and prompts.

## IELTS and TOEFL iBT writing

The **IELTS and TOEFL iBT** section covers IELTS Academic Task 1, General Training Task 1, and shared Task 2, plus TOEFL iBT Build a Sentence, Write an Email, and Write for an Academic Discussion. Guidance follows the site language, while original task prompts, models, and responses are in English. Guided and independent work is saved separately by task in the current browser. The section provides practice without generating official scores.

## Learning paths and progress

The homepage groups lessons into writing foundations, genres, and exam preparation. The genre path includes complaint letters, reviews, and proposals in both practice languages. **My progress** shows saved work for the selected language and context, plus English exam practice, on the current browser. The lesson navigation jumps to the model, guided work, drafting, or revision where available.

## Lesson practice sequence

Workshop lessons move from a model and comprehension questions to controlled decisions with feedback, sentence-by-sentence writing with optional starters, and a full task in a new situation. Independent practice uses a fresh prompt without sentence starters. The paragraph module uses selection and ordering before guided construction. IELTS and TOEFL writing use the same progression with English task material and bilingual guidance, and TOEFL sentence practice moves from a worked example to phrase-order exercises with progressively less help.

The sentence workshop includes an advanced connector reference, controlled checks on meaning and punctuation, and a supported rewrite and independent challenge. It adapts the functional categories in Virginia Evans's *Successful Writing Proficiency* appendix (printed pp. 158–159) and the connector-revision work in Unit 6c, using original examples in both languages.

## Useful language

Choose Intermediate, Upper Intermediate or Proficiency on the home page or in a workshop. The setting is remembered per practice language. The 18 standard lesson routes have bilingual examples and a short exercise for each level in `intermediate.js` and `useful-language.js`. Each level saves its own response alongside the shared lesson draft. Worksheets and guides include the selected level. See [teaching notes](docs/evans-curriculum-map.md).

## Search and language URLs

The Portuguese homepage lives at the project root and the English homepage at `en.html`. Both link to static, bilingual pairs of writing guides. Each guide opens the matching interactive workshop. Practice responses stay in the browser.

Run `node scripts/build-search.mjs` from the project root with Node 22.12+ after changing public lesson content, paths, metadata or entry assets. Commit the regenerated homepages, `guias/`, `guides/` and `sitemap.xml` together. The script uses the GitHub Pages project URL for canonical links and language alternatives. Update that base if the domain changes.

The sitemap is at https://riaanptrs.github.io/escrita-clara/sitemap.xml. Search Console submission requires a verified property. A project directory cannot provide domain-level robots.txt rules.
