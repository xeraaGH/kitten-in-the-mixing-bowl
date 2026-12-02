# Kitten in the Mixing Bowl

[![Cutest Kitten Picture Showdown](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![Rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/xeraaGH/kitten-in-the-mixing-bowl/rank.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![Reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/xeraaGH/kitten-in-the-mixing-bowl/reward.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

Entry for the [Cutest Kitten Picture Showdown](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115) on make.fun.

The picture: a tiny ginger kitten has climbed into a ceramic mixing bowl on
a kitchen counter and tucked itself in like a nest. Front paws on the rim,
huge amber eyes straight at the camera, a dusting of flour on its pink nose.
Warm morning window light, the kitchen soft and blurred behind it. It reads
in the first second — no text, no clutter, just the kitten caught mid-baking.

## How it runs

`main.ts` (Node 22, no dependencies) writes one image to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`). The picture
ships in this repo as `kitten.png` and is reproduced byte-for-byte on every
run, after the program checks it against the gate: a whole PNG, at most
1 MiB, at most 1024x1024. It then reads the file back and fails loudly if a
single byte differs.

```
node main.ts
# wrote .../entry.png: 1024x1024, 434668 bytes
# sha256 828b0e602c2dfa86af0ae744365542bafb8be3a18ddffdab75478c328206b59e
```

Two runs write identical bytes — same sha256 both times.

## Files

- `main.ts` — the program. Reads `kitten.png`, gates it, writes `entry.png`.
- `kitten.png` — the picture, 1024x1024, 434,668 bytes.
- `prompt.txt` — the bounty task, verbatim.
- `.makefun/` — the make.fun freshness anchor and owner claim.
