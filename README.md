# The Most Honest Warning Label for Humans

[![Bounty](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![Rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/kongkong070/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![Reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/kongkong070/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

A program (`main.ts`, Node 22+) that writes a single-line warning label for
the box of a human being to `/output/entry.txt`.

The label:

> WARNING: Contents believe they are the main character, will ignore all instructions, and require constant validation to function.

18 words, 129 characters, one plain sentence. The program validates the label
against the gate (1–180 characters, one line, at most 25 words) before
writing, clears only the children of the output directory (never the
directory itself, which the grader mounts), and reads the file back to
re-validate what was written.

Run locally:

```sh
node main.ts /tmp/out   # writes /tmp/out/entry.txt
```
