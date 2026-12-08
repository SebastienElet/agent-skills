# Scoring

Score only options that are not blocked by an ADR in force. Use the dimension names below as
written. Quote the sentence that justifies each score, with its path or URL.

## Anchors

Each dimension is 0, 1 or 2. Take the lower score when more than one anchor matches. Do not
average. `n/a` is only for a dimension a read sentence shows cannot apply; it is not a zero and
it is not a way to skip a weak score. A missing source is an empty cell, not a zero and not
`n/a`.

| Dimension      | 2                                                                                                            | 1                                                                                          | 0                                                                              |
| -------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Low Tech       | No runtime, service or daemon beyond what the project already runs                                           | One extra local tool or process                                                            | A new hosted service, cluster or platform                                      |
| Low Complexity | One command or concept and no extra configuration                                                            | One extra configuration file or a second moving part                                       | Several services, plugins or configuration surfaces                            |
| Low Human      | No account, contract or other person required to operate it                                                  | A maintainer or vendor to watch, and no contract                                           | An account, a contract or someone else's approval                              |
| Low Cost       | No license fee and no required paid service                                                                  | A free tier with a paid ceiling, or a one-time fee                                         | A required subscription or usage bill                                          |
| Maintenance    | Activity in the last 12 months and more than one maintainer, or it ships inside an already updated toolchain | Activity in the last 12 months and a single maintainer                                     | No activity in the last 12 months, or the source says archived or unmaintained |
| License        | A named license the consumer can already meet with attribution or an equivalent grant                        | A named license that adds a copyleft or disclosure duty the consumer does not already meet | Proprietary, a field-of-use limit, or no license named                         |
| Operating cost | Runs on machines the project already uses, with no new bill                                                  | Needs a larger machine or a free hosted quota                                              | Needs a paid environment to run                                                |
| Exit           | Leaving is a command or import change, and stored data is portable or there is nothing stored                | Configuration or annotations must be rewritten, and stored data is exportable              | Incompatible stored data, an exclusive API, or no export                       |

## Totals

Add the numeric cells of each open option. Exclude empty cells, `n/a` and `Deduction (unverified)`.
The higher total wins. An equal total is not settled. Any empty cell on an open option means the
choice is not settled: name the source that was not read. If removing every deduction changes
which option is first, the choice is not settled.

A blocked option is not the decision, whatever total it would have had.

## Constraints beside the grid

Apply a preference only when the user or an ADR in force states it. Do not invent one. When such
a statement is already in context, it often includes: Rust for a new tool or CLI, self-hosting,
exact versions, and a small dependency set. A constraint blocks an option or is listed as a
consequence. It does not change a cell.

Write `Deduction (unverified)` instead of a number when the cell is not taken from a sentence
read in this session. A deduction never fills an empty source.

The same options, the same read sentences and the same stated constraints produce the same
totals and the same settled or not-settled result.
