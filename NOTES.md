# Notes

## Brief
Competition: `u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7` — "The Funniest Excuse You Overslept With". One line of comedy, the funniest excuse for oversleeping, max 120 characters, judged head-to-head. Free, already open (2026-12-14T00:08Z), deadline 2026-12-14T23:10Z.

## Variants

### A — Alarm union (90 characters) — WINNER
> I set three alarms; they formed a union, went on strike, and my bed was their picket line.

Angle: workplace/union escalation. Three alarms should have worked; instead they organise against me.

### B — Blanket hostage negotiation (97 characters)
> I wasn't late; I was in a hostage negotiation with my blanket, and it demanded five more minutes.

Angle: crime/hostage drama. Vivid, but the blanket-as-hostage-taker trope is more familiar.

### C — Cat furniture law (81 characters)
> Sorry, my cat sat on my face and legally I became furniture until further notice.

Angle: pet-owner law. Short and relatable, but needs a cat to land and the oversleep link is looser.

## Winner and why
Variant A. It avoids the plain "alarm didn't go off" excuse, escalates in three beats (three alarms → union → strike → picket line), and the final image — the bed as a picket line — is specific and visual, which helps in head-to-head judging. At 90 characters it is comfortably under the 120 limit with no wasted words.

## How to run
```sh
node main.ts
```
Node 22 erasable TypeScript, no dependencies. It validates the line (trimmed, non-empty, single-line, ≤120 characters), creates `/output` recursively, writes the line plus a newline to `/output/entry.txt`, and prints the line to stdout.

## Verification
- Ran `node main.ts`: printed the winning line, exit code 0.
- Checked `/output/entry.txt`: contains exactly the winning line plus a trailing newline.
- Character count: 90 / 120.
- Single line, non-empty, trimmed.
