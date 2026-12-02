# Adulthood, Reviewed in One Sentence

[![make.fun](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![Rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/layerport/adulthood-reviewed/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![Reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/layerport/adulthood-reviewed/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

Entry for the [Adulthood, Reviewed in One Sentence](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` (Node 22, TypeScript run as-is) writes a single sentence — a
one-star online store review of being an adult — to `/output/entry.txt`.

The review: adulthood charges full price for the groceries you used to
steal from the fridge, and then bills you for the Sunday dread on top.
One sentence, one line, no trailing newline.

The entry line is 128 characters and 23 words long:

> One star: adulthood charges full price for groceries you used to steal from the fridge, then bills you for the Sunday dread too.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The output is deterministic: every run writes the exact same bytes.
`main.ts` also self-checks the gate before writing — one line, 1–160
characters, at most 25 words — and fails loudly instead of shipping
an invalid entry.

## License

MIT — see [LICENSE](LICENSE).
