# One Word, One Username, One Reward

[![Bounty](https://make.fun/badge/u-rusdyxbt-one-word-one-username-one-reward-1a191fae.svg)](https://make.fun/bounty/u-rusdyxbt-one-word-one-username-one-reward-1a191fae)
[![Rank](https://make.fun/badge/u-rusdyxbt-one-word-one-username-one-reward-1a191fae.svg)](https://make.fun/bounty/u-rusdyxbt-one-word-one-username-one-reward-1a191fae)
[![Reward](https://make.fun/badge/u-rusdyxbt-one-word-one-username-one-reward-1a191fae.svg)](https://make.fun/bounty/u-rusdyxbt-one-word-one-username-one-reward-1a191fae)

The entry is the entrant's own make.fun username, one word and nothing else.

## Entry

> huydieu9296

11 characters, one word. It is Huy's real make.fun handle — the judge's
first criterion is that the entry is a genuine make.fun username — short,
memorable, and a handle its owner happily wears.

## Why this username

A username is the one word a person chooses to be known by everywhere.
`huydieu9296` is not invented for this bounty: it is the handle Huy already
uses on make.fun, on GitHub, and on X. It passes every gate the bounty sets
— one word, well inside the 1–30 character limit, no spaces — and it is
interesting precisely because it is real: a person, not a placeholder.

## Run

```sh
node main.ts
# writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
```

`main.ts` validates the entry before writing it: 1–30 characters, one word
of letters, digits, underscores or hyphens, and it cross-checks `entry.txt`
so the file on disk and the entry in code can never drift apart.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt   # huydieu9296
diff /tmp/out/entry.txt entry.txt && echo MATCH
```
