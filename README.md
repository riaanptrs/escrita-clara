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
