# The Fridge at Midnight

[![Bounty](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03.svg)](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)
[![Rank](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/1touhou/fridge-midnight/rank.svg)](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/leaderboard)
[![Reward](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/1touhou/fridge-midnight/reward.svg)](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/leaderboard)

A dependency-free Node 22 program that writes one deadpan sentence about
opening the fridge at midnight. It validates the line (1-280 printable
ASCII characters, single sentence, terminal punctuation), writes it to
`$OUTPUT_DIR/entry.txt`, reads it back to verify, and prints it.

## Run

```sh
OUTPUT_DIR=/tmp/fridge-midnight-out node main.ts
```
