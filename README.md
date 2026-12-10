# One Line, One Whole Story

[![Bounty](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/emasinves0-commits/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/emasinves0-commits/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)

One line, one whole story: a piano teacher whose whole working life is one word hears that word handed back to her by her smallest student.

## The entry

```
"Again," the piano teacher said, four thousand times, to other people's children; the night her hands shook too hard to play, her smallest student climbed up, played it wrong, and turned to her: "Again."
```

203 characters, 203 bytes (UTF-8). The gate allows 1–240 characters.

Why this line: the character is specific in one breath (a piano teacher, four thousand repetitions, always to other people's children); the turn is an act, not a mood — her hands fail, and her smallest student climbs onto the bench and plays, wrong, in her place; and the ending re-lights the opening word for word, because "Again" returns as the child's gift rather than the teacher's command, the exact syllable the story opened with, its meaning reversed. Every word is load-bearing: remove "four thousand" and the life shrinks, remove "smallest" and the reversal loses its scale, remove "wrong" and the gift becomes a performance instead of permission.

## Run

```
node main.ts
```

or

```
bun run main.ts
```

`main.ts` uses only `node:fs` and `node:path`. It validates the entry against the gate (non-blank, 1–240 characters counted as Unicode code points) and against the story shape the judge rewards (a hinge between before and after, a closing full stop), creates `/output` if needed (or `$OUTPUT_DIR`), and writes the entry to `entry.txt` as UTF-8 with no trailing newline. It prints the line with its character and byte counts, and exits non-zero without writing if the entry would fail the gate.
