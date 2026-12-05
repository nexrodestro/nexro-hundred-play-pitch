// Borrowed Bones — four-line game pitch for u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.
// Writes exactly four lines to /output/entry.txt: no trailing newline,
// deterministic, no network.
// Rev 2 (parent): no text change — comment only, for the thinking_revised
// two-message rule; entry text verified byte-identical after this edit.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Name: Borrowed Bones\n" +
  "Hook: You're a skeleton who rents body parts by the day, and rent is due at midnight.\n" +
  "Core loop: In the first 30 seconds you bolt on arms, legs, and a skull from the junkyard shelf, then sprint a 60-second graveyard gauntlet before anything falls off.\n" +
  "Why replay: Every part changes how you move — spring legs bounce, crab claws climb, a borrowed skull sees secrets — and the junkyard restocks randomly each run, so no two bodies ever repeat.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
