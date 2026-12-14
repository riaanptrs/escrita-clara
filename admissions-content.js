export const admissionsSystems = [
  {
    name: ['Brasil', 'Brazil'],
    detail: [
      'O ENEM pede um texto dissertativo-argumentativo com proposta de intervenção. Vestibulares próprios podem pedir gêneros e leituras diferentes. Consulte o edital da edição e o comando da prova.',
      'ENEM asks for an argumentative essay with an intervention proposal. University-run vestibulares can set different genres and reading requirements. Check the current notice and the prompt.',
    ],
    sources: [
      ['Inep · ENEM', 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/orientacoes'],
      ['Fuvest', 'https://www.fuvest.br/vestibular/'],
      ['Comvest · Unicamp', 'https://www.comvest.unicamp.br/vestibular/'],
    ],
  },
  {
    name: ['Estados Unidos', 'United States'],
    detail: [
      'A candidatura pode pedir uma redação pessoal e respostas complementares. Verifique quais são exigidas pela instituição. A seção Reading and Writing do SAT regular avalia leitura e edição com questões de seleção.',
      'An application may ask for a personal essay and institution-specific short responses. Check what your college actually requires. The regular SAT Reading and Writing section tests reading and editing through selected-response questions.',
    ],
    sources: [['Common App', 'https://www.commonapp.org/apply/essay-prompts'], ['College Board · SAT', 'https://satsuite.collegeboard.org/sat/whats-on-the-test/reading-writing']],
  },
  {
    name: ['Reino Unido', 'United Kingdom'],
    detail: [
      'Na UCAS, a declaração pessoal para ingresso a partir de 2026 é organizada em três perguntas sobre motivação, preparação acadêmica e experiências fora dos estudos. Alguns cursos têm provas adicionais. O LNAT, por exemplo, inclui uma redação argumentativa.',
      'For 2026 entry onwards, the UCAS personal statement is organised around three questions on motivation, academic preparation, and experience outside formal study. Some courses require an additional test. The LNAT, for example, includes an argumentative essay.',
    ],
    sources: [['UCAS · Personal statement', 'https://www.ucas.com/applying/applying-university/writing-your-personal-statement'], ['LNAT · Test format', 'https://lnat.ac.uk/what-is-lnat/']],
  },
  {
    name: ['Canadá', 'Canada'],
    detail: [
      'Os requisitos variam por universidade e curso. Quando a candidatura pede um perfil pessoal ou respostas complementares, prepare exemplos específicos sobre sua contribuição e o que aprendeu.',
      'Requirements vary by university and programme. Where a personal profile or supplemental response is requested, prepare specific examples of your contribution and what you learned.',
    ],
    sources: [['UBC · Personal profile', 'https://you.ubc.ca/applying-ubc/how-to-apply/personal-profile/']],
  },
  {
    name: ['Austrália', 'Australia'],
    detail: [
      'A admissão pode usar resultados do ensino médio e requisitos adicionais do curso. As respostas analíticas de exames como HSC English são exemplos de escrita escolar que pode preparar o candidato. Confira separadamente se o curso pede portfólio ou declaração.',
      'Admission can use school results and course-specific requirements. Analytical responses in exams such as HSC English are examples of school writing that can prepare applicants. Check separately whether the course requires a portfolio or statement.',
    ],
    sources: [['UAC · Admission criteria', 'https://www.uac.edu.au/future-applicants/admission-criteria'], ['NESA · HSC English', 'https://www.nsw.gov.au/education-and-training/nesa/curriculum/english']],
  },
  {
    name: ['França', 'France'],
    detail: [
      'O baccalauréat e a candidatura pelo Parcoursup são processos distintos. A prova de francês pode incluir commentaire ou dissertation, conforme a via; a candidatura segue os requisitos de cada formação.',
      'The baccalauréat and the Parcoursup application are distinct. The French examination can involve commentary or dissertation depending on the track. The application follows the requirements of the individual course.',
    ],
    sources: [['Ministère de l’Éducation nationale', 'https://www.education.gouv.fr/le-baccalaureat-general-10457'], ['Parcoursup', 'https://www.parcoursup.gouv.fr/']],
  },
  {
    name: ['Alemanha', 'Germany'],
    detail: [
      'O percurso de admissão depende da qualificação, da universidade e do curso. Uma carta de motivação ou prova de idioma pode fazer parte do processo. Use o edital da instituição para confirmar idioma, formato e prazo.',
      'The admissions route depends on qualifications, university and subject. A motivation letter or language test may be part of the process. Check the institution’s instructions for language, format, and deadline.',
    ],
    sources: [['DAAD · Requirements', 'https://www.daad.de/en/studying-in-germany/requirements/'], ['uni-assist', 'https://www.uni-assist.de/en/how-to-apply/']],
  },
  {
    name: ['Índia', 'India'],
    detail: [
      'Há provas diferentes por área e instituição. JEE Main é um exemplo de seleção com provas por disciplina, incluindo formatos próprios para seus diferentes cursos. Confira a modalidade; não presuma uma redação pessoal geral.',
      'Tests differ by discipline and institution. JEE Main is an example of subject-based selection, with different papers for different courses. Check the paper and programme rather than assuming an application essay is required.',
    ],
    sources: [['NTA · JEE Main', 'https://jeemain.nta.nic.in/'], ['NTA · CUET-UG', 'https://cuet.nta.nic.in/']],
  },
  {
    name: ['China', 'China'],
    detail: [
      'A prova de língua chinesa do Gaokao pode incluir uma composição a partir de um tema ou material de apoio. Confira a prova da sua região e edição. Praticar interpretação e argumentação em português ou inglês ajuda na técnica, mas não substitui a escrita em chinês.',
      'The Chinese-language Gaokao paper can include composition in response to a theme or supplied material. Check your region and year. English or Portuguese practice helps with technique but does not replace writing practice in Chinese.',
    ],
    sources: [['Ministry of Education', 'https://www.moe.gov.cn/']],
  },
  {
    name: ['Japão', 'Japan'],
    detail: [
      'O Common Test e a seleção própria da universidade têm funções diferentes. Algumas vias institucionais incluem 小論文, um texto argumentativo curto. Leia a modalidade de seleção do curso para saber se ela exige esse texto.',
      'The Common Test and university-specific selection serve different roles. Some institutional routes include a short argumentative essay (小論文). Check the selection route for your course to see whether it requires one.',
    ],
    sources: [['National Center for University Entrance Examinations', 'https://www.dnc.ac.jp/kyotsu/']],
  },
  {
    name: ['Coreia do Sul', 'South Korea'],
    detail: [
      'O CSAT é diferente das vias de seleção das próprias universidades. Quando houver uma prova institucional de redação ou argumentação, consulte os materiais de preparação e os critérios da universidade.',
      'The CSAT differs from university-run selection routes. If a university sets a written argument or essay test, use its own sample tasks and criteria.',
    ],
    sources: [['KICE · CSAT', 'https://www.suneung.re.kr/']],
  },
  {
    name: ['Singapura', 'Singapore'],
    detail: [
      'O General Paper do nível A é um exemplo de qualificação escolar com ensaio e compreensão. A universidade pode pedir respostas próprias na candidatura; verifique o curso e a via de ingresso.',
      'A-Level General Paper is an example of a school qualification with essay and comprehension work. A university may ask for its own written responses in the application; check the programme and route.',
    ],
    sources: [['SEAB · A-Level syllabuses', 'https://www.seab.gov.sg/gce-a-level/a-level-syllabuses-examined-for-school-candidates/'], ['NUS · Undergraduate admissions', 'https://nus.edu.sg/oam/']],
  },
]
