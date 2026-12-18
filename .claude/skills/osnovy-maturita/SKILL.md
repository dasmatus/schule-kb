---
name: osnovy-maturita
description: Use when the student hands over curricula (učebné osnovy), syllabi, sylaby or class material for schule-kb, asks what the maturita needs from a subject, or asks for notes against TČOZ, PČOZ or ekonomika topics.
---

# Notes against the maturita

## Context

A curriculum lists what each year teaches,
but the maturita asks for a slice of it.
This skill writes notes on that slice only.

## Rules

1. The scope is TČOZ T01 to T25, ekonomika
   E01 to E33 and PČOZ, the project. Drop
   anything that maps to none of them.
2. A topic's scope is its okruh wording, in
   the `Oficiálne znenie` callout or `Zadanie`.
   Same subject is not same topic.
3. Requirements are the "Žiak vie / dokáže"
   lines, read in the original. School
   tables shift rows, so judge each line by
   its content, not its position.
4. Never write a note per subject that
   restates the curriculum. Each requirement
   goes into the topic note it belongs to.
5. Check the topic note before writing.
   Covered means answered, not mentioned.
6. Write each gap under `## Doplnené z
   osnov`, one `###` per gap, placed before
   the oral summary.
7. List every requirement under `## Čo chcú
   osnovy`: ✅ with the heading that answers
   it, ➕ with the new subheading, then the
   subject and year.
8. Give each ➕ one or two `[!question]-`
   cards in `## Kontrolné otázky`.
9. Never wikilink a heading of the same note.
   The validator rejects the empty target, so
   name the heading in italics.
10. Append only. Fix a fact you can prove
    wrong, and report the fix.
11. Leave out what you cannot verify. A rate
    that changes yearly carries its year.
12. File the original in `99 Zdroje` with a
    row in `Zdroje – pôvodné dokumenty`, and
    map it in `Požiadavky z učebných osnov`.
13. Run `.github/scripts/validate-vault.py`
    before committing.

## Rationalizations to reject

| Excuse | Why it fails |
|---|---|
| "A full summary of the syllabus is more complete" | Nobody revises from it. The exam asks the okruh. |
| "This requirement is close enough" | If the okruh wording does not cover it, drop it. |
| "The note mentions it, so it is covered" | A mention is not an answer you can say out loud. |
| "Grouping by subject is easier" | The exam is per topic. Group by topic. |

## Target audience

- **fucking don't care**: wants a summary.
- **don't care**: wants the list of topics.
- **care**: wants to know what is missing.
- **really care**: wants each gap written
  out, with cards to drill.
- **Matus**: the last two, in Slovak, and no
  page he will never open.

## Post-run checklist

- [ ] Every new line sits in a T, E or PČOZ
      note?
- [ ] Every ➕ has a subsection and a card?
- [ ] No per-subject curriculum note added?
- [ ] Original in `99 Zdroje` with a row?
- [ ] `validate-vault.py` passes?
