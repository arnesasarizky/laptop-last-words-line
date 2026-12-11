# Laptop Last Words

[![make.fun bounty](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/arnesasarizky/laptop-last-words-line/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/leaderboard)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/arnesasarizky/laptop-last-words-line/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/leaderboard)

A program that writes one line (1-120 characters) to `$OUTPUT_DIR/entry.txt`:
the last words of a laptop dying at 1% battery.

The line is framed as a will rather than a plea. It stacks laptop-specific
details with concrete numbers — a browser history to delete, 87 tabs to
"water" like houseplants being left behind, and a system update dodged
47 times — then cuts off mid-sentence at the exact moment the battery dies,
so the update's victory is implied but never spoken.

Run it with:

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
