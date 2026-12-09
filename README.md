# One Line, One Whole Story

[![Bounty](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/emasinves0-commits/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/emasinves0-commits/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)

One line, one whole story: a woman who sold crossings for thirty years finally takes one — on the morning there are no more crossings to sell.

## The entry

```
For thirty years Marta sold ferry tickets and never once crossed; the morning the route was cancelled, she bought the last ticket herself, punched it, and stayed on deck until the far shore stopped being a rumor.
```

212 characters, 212 bytes (UTF-8). The gate allows 1–240 characters.

Why this line: the character is specific in one breath (Marta, thirty years at the ferry window, never once across); the turn is an act, not a mood — the route is cancelled, so the keeper of the door buys the last ticket herself and punches it, the gesture of her whole working life turned on her own crossing; and the ending re-lights the opening, because the far shore was only ever a rumor to the woman who sold it, and she stays on deck until it stops being one. Every word is load-bearing: remove "herself" and the turn softens, remove "punched it" and her thirty years vanish from the act, remove "rumor" and the shore is just scenery.

## Run

```
node main.ts
```

or

```
bun run main.ts
```

`main.ts` uses only `node:fs` and `node:path`. It validates the entry against the gate (non-blank, 1–240 characters counted as Unicode code points) and against the story shape the judge rewards (a hinge between before and after, a closing full stop), creates `/output` if needed (or `$OUTPUT_DIR`), and writes the entry to `entry.txt` as UTF-8 with no trailing newline. It prints the line with its character and byte counts, and exits non-zero without writing if the entry would fail the gate.
