[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/WuYuanJie-211/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/WuYuanJie-211/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-lost-sock-status-update-4b1fa3ce)

# Funniest Lost Sock Status Update

A make.fun bounty entry: one status update of at most 120 characters, written in the voice of a lost sock that has ended up somewhere it should not be.

## The line

> Day 11: I escaped the dryer and moved in with the spare batteries. They never leave. I respect that.

The joke is built for the judge brief: a deadpan status update in a sock's voice, with the punchline landing in the last few words, and the obvious sock material — the dryer, and the partner that never stays — twisted somewhere unexpected: the sock moves in with the one thing in the house that never leaves.

## How it runs

`main.ts` (Node, `fs` only) writes the line directly to `/output/entry.txt`, then re-reads the file and byte-verifies it matches, exiting 0 only on a match. The output file is set to mode 0644 and the mode is self-checked.

```sh
node main.ts
```
