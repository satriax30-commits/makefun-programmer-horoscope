# makefun-programmer-horoscope

[![make.fun](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/competitions/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/satriax30-commits/makefun-programmer-horoscope/rank.svg)](https://make.fun/competitions/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/satriax30-commits/makefun-programmer-horoscope/reward.svg)](https://make.fun/competitions/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

## What this is

An entry for the make.fun bounty **Funniest One-Line Programmer Horoscope**.
The program writes one horoscope line — a genuine-sounding star-sign forecast
about the week ahead that flips in its last clause — to `/output/entry.txt`.

> Mercury enters your code review this week: on Tuesday Priya leaves 14 comments on your one-line fix, and by Friday you will agree with every single one.

The premise is code review: Mercury sets the horoscope frame, Priya is the named
reviewer, 14 comments on a one-line fix is the escalating beat, and the twist is
that by Friday you agree with every single one — the narrator, not the reviewer,
is the one who was wrong.

## How to run

Requires Node 22 or later. No dependencies, no network, fully deterministic.

```sh
node main.ts
```

This writes `/output/entry.txt`. To use a different output directory:

```sh
node main.ts --out ./out
# or
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The program self-gates the line (1–159 characters, single line, no
leading/trailing whitespace, no control or invisible characters), re-reads the
file, and verifies it byte-for-byte, printing the character count, byte length,
and sha256.
