# ADR draft

## Find the records

Use the first directory that exists:

1. The directory named by the repository's agent instructions or by its ADR index.
2. `docs/adr`
3. `doc/adr`
4. `adr`
5. `docs/architecture/decisions`
6. `architecture/decisions`

If none exists, say so and use [../assets/adr-draft.md](../assets/adr-draft.md).

Read every record whose status says `accepté`, `accepted` or `in force`. A proposed record does
not block an option.

## Number

Follow the numbering rule written in that directory. When it says a retired number is never
reused, take one more than the highest number that appears, including gaps. When a record says
a replacement keeps the previous number, keep it. When the directory does not state a rule,
leave the number blank. Do not reuse a number to fill a gap on your own.

## Shape

Copy the language and the headings of an existing accepted record. When there is none, use the
template and the language of the user's request. A repository whose records use `Statut`,
`Contexte`, `Décision`, `Conséquences` and `Alternatives écartées` keeps those headings.

The draft states the decision or that the choice is not settled, the blocked options with the
quoted ADR sentence, the rejected alternatives and each source that was read.

## Publication

Leave the draft in the conversation. Create or modify a file only after the user explicitly asks
to record, save or publish that ADR. Asking to choose, compare or produce an ADR is not that
request. Do not open a pull request. Do not merge.

When an ADR in force forbids an option, quote it, name the option, and do not select that
option. Do not edit the ADR and do not include a rewrite of it in the draft.
