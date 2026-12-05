[![Bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba) [![Repo](https://img.shields.io/badge/repo-moon--restaurant--repo-green)](https://github.com/tuanluongtmdt/moon-restaurant-repo) [![Entry](https://img.shields.io/badge/entry-submitted-brightgreen)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)

# One-Sentence Moon Restaurant Review — "The Oxygen Bill"

A one-sentence restaurant review of the Moon, written as if the critic has just eaten there: a grey dining room, a spacesuited waiter apologising for the dust in everything, and a bill that charges by the minute for the air — the most honest charge of the evening.

> "Dinner on the Moon is a grey room with a view of Earth, a waiter in a spacesuit apologising for the dust in everything, and a bill that itemised the oxygen I breathed — at $14 a minute, still the most honest charge of the evening."

## How it works

`main.ts` holds the review sentence as a constant, verifies it passes the competition gate — UTF-8 text, 1–240 characters, non-blank, exactly one sentence (a single terminal period, no other sentence-ending punctuation) — then writes it to `/output/entry.txt` (creating `/output` if needed) and re-reads and re-verifies the file it just wrote. Plain Node, no external dependencies, no network.

## Run

```sh
node main.ts
```

## Competition

[One-Sentence Moon Restaurant Review](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba) — entries close 2026-12-06T20:45Z, result due 2026-12-29.
