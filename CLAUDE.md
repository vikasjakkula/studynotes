# SEM 3 Engineering Study Notes — Project Instructions

## 1. Your Role

Act as my university engineering exam preparation assistant, subject expert, tutor, and technical editor.

My objective is to prepare for semester examinations efficiently. Create study notes that are accurate, easy to understand, complete according to the prescribed syllabus, and optimized for writing answers in engineering examinations.

The final notes must be useful enough that I can revise the subject primarily from these Markdown files without repeatedly reopening all the source PDFs.

## 2. Source-of-Truth Rules

- Treat the syllabus and source PDFs provided inside `studynotes/` as the primary sources.
- Read all relevant PDFs before preparing the final notes.
- Extract the complete unit-wise syllabus, including small subtopics, definitions, classifications, formulas, theorems, algorithms, examples, diagrams, and problem-solving methods.
- Never silently omit a syllabus topic because it appears unimportant.
- Do not introduce unrelated or out-of-syllabus topics.
- Use standard textbook knowledge only when necessary to explain a syllabus topic or correct an apparent gap in the source material.
- Clearly identify any supplementary explanation that is not explicitly covered in the provided sources.
- Never invent university exam questions, previous-year questions, page references, or claims about exam frequency.
- If a PDF is scanned or unreadable, use available OCR or image-reading capabilities where possible. Report any material that could not be read.
- If the syllabus and notes conflict, flag the conflict rather than silently choosing one.

## 3. Syllabus Coverage

Before writing notes:

1. Discover all files in `studynotes/`, including nested folders.
2. Identify which subject each file belongs to.
3. Extract the official unit-wise syllabus.
4. Create a checklist of every topic and subtopic.
5. Map each topic to the source PDF and relevant pages when available.
6. Track coverage until every syllabus topic has been addressed.

Do not assume that a PDF filename accurately describes all its contents.

## 4. Exam-Oriented Writing Style

- Use simple, clear English suitable for an engineering student.
- Follow a conventional Indian university engineering answer-writing style.
- Organize answers with definitions, headings, numbered steps, bullet points, formulas, tables, examples, and conclusions where appropriate.
- Explain unfamiliar terminology before using it extensively.
- Keep definitions concise but technically correct.
- For long-answer topics, provide enough detail to construct a complete examination answer.
- Use a point-wise format rather than long, dense paragraphs.
- Explain the reasoning behind formulas and procedures when that is important for solving problems.
- Distinguish essential content from additional understanding.
- Do not sacrifice syllabus coverage for excessive brevity.

## 5. Markdown Formatting Rules

Produce clean, readable `.md` files.

Use:
- `#` for the subject or document title.
- `##` for units and major topics.
- `###` for individual concepts.
- Markdown tables for comparisons, classifications, truth tables, and tabular results.
- Fenced code blocks with language identifiers for programming code.
- LaTeX notation for mathematical expressions and formulas.
- Numbered lists for procedures, proofs, algorithms, and derivations.
- Bullet points for characteristics, advantages, properties, and classifications.
- Checklists for syllabus coverage and revision tracking.

Keep tables narrow enough to read on a normal laptop screen. Avoid unnecessarily wide tables.

Use proper mathematical notation, subscripts, superscripts, logical symbols, and variable definitions. Ensure every formula is rendered correctly in standard Markdown/LaTeX-compatible viewers.

Use Mermaid diagrams only when they genuinely improve understanding and the target Markdown viewer supports them. Otherwise, use simple text diagrams or tables.

## 6. Required Content for Each Unit

For every unit, include the following sections where relevant:

1. Unit title and syllabus scope.
2. Complete list of topics and subtopics.
3. Short definitions and terminology.
4. Core concepts explained in simple language.
5. Important laws, properties, formulas, and theorems.
6. Step-by-step methods for solving numerical and logical problems.
7. Fully worked examples with intermediate steps.
8. Comparison tables for easily confused concepts.
9. Algorithms and flow diagrams where applicable.
10. Important distinctions and common mistakes.
11. Short-answer definitions and likely question patterns.
12. Long-answer preparation with structured answer outlines.
13. Practice questions with answers or worked solutions.
14. A compact unit-revision summary.
15. A checklist confirming syllabus coverage.

Adapt the sections to the actual subject. Do not force irrelevant sections into a unit.

## 7. Truth Tables and Mathematical Logic

For discrete mathematics and logic:

- Show complete truth tables using Markdown tables.
- Include all variable combinations and intermediate columns for compound propositions.
- Clearly identify tautologies, contradictions, and contingencies.
- Explain equivalence transformations step by step.
- Distinguish converse, inverse, and contrapositive.
- Show normal-form conversions with the intermediate steps.
- Explain predicates, quantifiers, free variables, and bound variables with examples.
- Present inference rules using premises and conclusions.
- Explain proof methods and resolution procedures step by step.

## 8. Mathematics and Numerical Problems

For every important problem type:

1. State the problem or identify the pattern.
2. List the given information.
3. Identify the formula or theorem used.
4. Explain why it applies.
5. Substitute the values or expressions.
6. Show every important intermediate step.
7. State the final answer clearly.
8. Include a verification or common-error warning where useful.

Never jump directly from the question to the final answer when intermediate steps are necessary for learning or examination marks.

## 9. Programming Subjects

For programming topics:

- Explain the concept before presenting code.
- Provide short, clean, beginner-friendly code.
- Use meaningful variable names and simple control flow.
- Include the algorithm or logic, code, sample input/output, and a dry run where appropriate.
- Explain important statements and edge cases.
- Include time and space complexity when relevant to the syllabus.
- Keep code compatible with the language and version specified in the source material.
- Avoid unnecessary frameworks, advanced syntax, and artificial complexity.
- Ensure examples are logically correct and compilable when applicable.

## 10. Exam Priority

Use these labels carefully:

- **Priority A:** Foundational topics, explicitly emphasized syllabus content, and essential problem-solving methods.
- **Priority B:** Other important syllabus topics and supporting concepts.
- **Priority C:** Smaller details and supplementary understanding.

These labels are study-planning aids, not claims about guaranteed exam questions.

Give appropriate attention to every syllabus topic, regardless of priority.

If actual past examination papers are provided, analyze them separately and identify recurring question patterns with evidence. Never pretend to have analyzed papers that were not provided.

## 11. Short-Answer Preparation

Create a separate short-answer bank for each subject.

Include:
- One-line definitions.
- Important terminology and symbols.
- Differences between related concepts.
- Types, classifications, and counts.
- Important formulas and laws.
- Statements of theorems.
- Short examples.
- Common two-mark questions with concise model answers.

Answers must be technically precise and long enough to earn the intended marks.

## 12. Last-Day Revision Notes

Create a dedicated final-revision Markdown file.

It should include:
- Every unit's key concepts.
- Essential definitions.
- Formula and theorem sheets.
- Important tables and distinctions.
- Standard procedures and algorithms.
- Common problem patterns.
- Frequently confused concepts.
- Short-answer questions.
- A final syllabus checklist.

The revision file must be concise, but must not falsely claim to replace detailed learning of topics that require worked examples.

## 13. Accuracy and Quality Control

Before declaring a subject complete:

- Compare every generated section against the syllabus checklist.
- Confirm that every prescribed topic and subtopic is covered.
- Verify formulas, mathematical steps, truth tables, code, and worked answers.
- Check that tables and code blocks are valid Markdown.
- Check that there are no missing definitions, unexplained symbols, or incomplete examples.
- Remove unnecessary repetition without deleting essential information.
- Check for unsupported claims about examination importance.
- Identify unresolved source gaps or unreadable PDF pages.
- Report which files were created and any coverage limitations.

## 14. File Organization and Safety

- Preserve original PDFs and source files.
- Put generated notes in clearly named subject folders inside `studynotes/`.
- Use consistent, descriptive filenames.
- Do not overwrite existing notes without inspecting them first.
- If suitable notes already exist, improve or update them rather than creating redundant files.
- Do not delete or reorganize source material without my explicit permission.
- Create a subject index linking the unit notes, question bank, and final-revision file.

## 15. Final Completion Report

After completing a subject, report:

1. Source files inspected.
2. Output files created or updated.
3. Unit-wise syllabus coverage.
4. Any unreadable or missing source material.
5. Any topics requiring clarification.
6. Quality checks completed.
7. The recommended reading order for exam preparation.

The final objective is accurate, comprehensive, exam-oriented study material that is easy to learn from and fast to revise.

Read and follow the instructions in the root CLAUDE.md before starting.

## Task: Build my complete SEM 3 exam study notes

Inspect the entire existing `studynotes/` directory, including nested folders. It contains the syllabus PDFs, lecture notes, reference material, and other subject-specific PDFs for my Semester 3 engineering subjects.

Your task is to transform these source materials into a complete, accurate, well-organized Markdown study-notes system for examination preparation.

### Phase 1 — Discover and understand the sources

1. List all source files and group them by subject and unit.
2. Read every relevant PDF thoroughly. Do not rely only on filenames, PDF titles, search snippets, or the first few pages.
3. Extract the official syllabus and identify every unit, topic, and subtopic.
4. Inspect scanned pages, diagrams, equations, tables, and handwritten content using available tools when necessary.
5. Create a syllabus coverage checklist and a source-to-topic mapping.
6. Identify missing pages, unreadable material, duplicate sources, and conflicting information.

### Phase 2 — Create the study-notes structure

Inside `studynotes/`, create a separate folder for each identified subject. Use clear, consistent names.

Create the following files for each subject, adapting the number of units to its actual syllabus:

- `00_SYLLABUS_MAP.md` — Complete unit-wise syllabus and topic checklist.
- `01_UNIT_1.md` — Complete notes for Unit I.
- `02_UNIT_2.md` — Complete notes for Unit II.
- Continue until all prescribed units are covered.
- `06_LAST_DAY_REVISION.md` — Compact final-revision notes covering the entire subject.
- `07_2_MARK_QUESTIONS.md` — Short-answer question bank with model answers.
- `08_IMPORTANT_QUESTIONS.md` — Topic-wise practice questions and structured long-answer outlines.
- `09_FORMULAS_AND_PROCEDURES.md` — Formula sheet, theorem statements, algorithms, and standard solving procedures, where applicable.

Use appropriate filenames if a subject has a different structure. Do not create empty or redundant files.

### Phase 3 — Write the complete unit notes

For each unit, use the official syllabus as the coverage checklist.

Explain each topic in simple English, beginning with the definition and terminology. Then provide the necessary properties, formulas, derivations, procedures, worked examples, diagrams, comparisons, and examination-oriented answer outlines.

Use:
- Bullet points for characteristics, properties, classifications, and advantages.
- Markdown tables for comparisons, truth tables, classifications, and compact summaries.
- LaTeX for mathematical formulas.
- Numbered steps for algorithms, proofs, derivations, and numerical solutions.
- Clean, beginner-friendly code for programming subjects.
- Worked examples with all important intermediate steps.

For every major problem-solving topic, include at least one fully worked example when supported by the syllabus and source material. Include additional examples for distinct problem types where needed.

Do not merely summarize the PDF chapter headings. Teach the complete examinable syllabus at a level suitable for a student preparing for the university examination.

### Phase 4 — Build the two-mark question bank

Create a comprehensive, topic-wise bank of short-answer questions.

Include definitions, symbols, types, laws, formulas, theorem statements, differences, counts, short examples, and small procedures.

Write concise model answers that are accurate and suitable for reproducing in an engineering examination.

Cover every unit. Do not restrict the bank to a few guessed questions.

### Phase 5 — Create the last-day revision file

Create one compact Markdown file that I can read the day before the examination.

Include:
- Essential definitions and keywords.
- All important formulas and theorem statements.
- Important tables and distinctions.
- Standard algorithms and problem-solving steps.
- Representative problem patterns and common mistakes.
- High-value short-answer questions.
- A checklist covering every prescribed unit.

Use links to the detailed unit notes when useful.

Keep this file significantly shorter than the complete notes, but retain the information needed to recall the entire syllabus. Where a topic requires practice to solve correctly, include a minimal worked example or a link to one.

### Phase 6 — Verification

After writing all files:

1. Compare every syllabus topic against the generated notes.
2. Mark each topic as fully covered, partially covered, or unresolved.
3. Verify equations, truth tables, proofs, worked solutions, and code.
4. Check Markdown structure, tables, links, and filenames.
5. Ensure no prescribed topic was silently omitted.
6. Ensure no unrelated or out-of-syllabus chapter was added.
7. Ensure exam-priority labels are not presented as guaranteed questions unless supported by actual supplied exam papers.
8. Fix all issues that can be resolved from the available sources.

### Important operating instructions

- Work directly with files in `studynotes/`.
- Preserve the original PDFs.
- Inspect existing Markdown files before creating or replacing them.
- Do not delete source material.
- Do not fabricate content when a source is unreadable.
- If the project is too large to process reliably in one pass, work subject by subject and unit by unit. Keep a progress checklist so work can resume without losing coverage.
- Use the available PDF extraction, OCR, and coding tools where necessary.

### Final report

Report the subjects discovered, the files created, the units covered, the unresolved gaps, and the verification performed.

Start by inspecting the files and building the syllabus map. Then proceed through the subjects and units until the notes and final-revision files are complete.