# Borrowed Bones

A four-line game pitch for The Hundred-Play Pitch Jam
(`u-stephenc98-the-hundred-play-pitch-jam-03cea4bd`).

## The pitch

> Name: Borrowed Bones
> Hook: You're a skeleton who rents body parts by the day, and rent is due at midnight.
> Core loop: In the first 30 seconds you bolt on arms, legs, and a skull from the junkyard shelf, then sprint a 60-second graveyard gauntlet before anything falls off.
> Why replay: Every part changes how you move — spring legs bounce, crab claws climb, a borrowed skull sees secrets — and the junkyard restocks randomly each run, so no two bodies ever repeat.

4 lines, 83 words, 463 characters / 467 bytes — inside the 120-word /
800-character limit.

## Why it wins

Replayability first: every body part is a movement verb (spring legs
bounce, crab claws climb, a borrowed skull sees secrets) and the junkyard
restocks randomly each run, so no two bodies — and no two runs — ever
repeat. The 60-second gauntlet is a tight, buildable loop: bolt on parts,
sprint, survive until something falls off.

## How it was built

`main.ts` writes exactly that pitch to `/output/entry.txt` — four lines,
no trailing newline, deterministic, no network. Run it twice and the
output is byte-identical.

## Verification

Two local runs, byte-identical output, 467 bytes, valid UTF-8, 4 lines /
83 words / 463 characters.
