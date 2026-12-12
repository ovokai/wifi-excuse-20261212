# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

[![Competition](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![Rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/ovokai/wifi-excuse-20261212/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![Reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/ovokai/wifi-excuse-20261212/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

A zero-dependency Node program that writes one funny line (at most 200
characters) to `entry.txt`: the excuse your Wi-Fi gave for dropping the
connection, in the router's own voice — blaming the neighbour's microwave,
43 elbowing devices, and its own need for a minute alone with its blinking
lights.

Competition: https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef

## Run

```sh
node main.ts
```

Writes `entry.txt` into `$MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`
when writable, otherwise `./output`. Output is deterministic: repeated runs
produce byte-identical files.
