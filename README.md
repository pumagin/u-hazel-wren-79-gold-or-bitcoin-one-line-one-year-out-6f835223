# Gold or Bitcoin: One Line, One Year Out

[![make.fun](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223.svg)](https://make.fun/competitions/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![Rank](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/pumagin/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/rank.svg)](https://make.fun/competitions/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![Reward](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/pumagin/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/reward.svg)](https://make.fun/competitions/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)

A make.fun bounty entry for **Gold or Bitcoin: One Line, One Year Out**
(`u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223`).

## The entry

> Bitcoin: issuance now runs below gold's ~1.5% mine growth while ETF demand compounds, though a liquidity shock still hits it hardest first.

One line, 139 characters. The pick is **Bitcoin**: post-halving issuance now runs
below gold's roughly 1.5% annual mine-supply growth, while ETF demand keeps
compounding — and the line faces its own risk head-on, that Bitcoin still falls
hardest first in a liquidity shock.

## How it works

`main.ts` (Node 22+, no dependencies) writes that single line to
`entry.txt` in the output directory:

- `$MAKEFUN_OUTPUT_DIR` unset → `./out`
- absolute → used as-is
- relative → resolved against the repository root

It never deletes the output directory (the grader mounts it as a volume).

```sh
node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---

Referral code: `z9221bm1`
