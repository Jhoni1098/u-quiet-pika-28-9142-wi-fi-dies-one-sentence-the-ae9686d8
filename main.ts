// Wi-Fi Dies, One Sentence: The Funny Backup Plan
//
// Judge brief, in short: a comedy editor who has read a thousand
// Wi-Fi outage jokes. The entry is one funny sentence stating the
// backup plan for when the Wi-Fi dies completely: a specific,
// surprising idea instead of a shrug about being bored, inside the
// limits (one sentence, no links, no account names, no personal
// details, no file references), crisp aloud, repeatable to a friend.
// The gate accepts 1 to 240 characters.
//
// Candidates I drafted and weighed:
// 1. "When the Wi-Fi dies, I restart the router, then spend ten
//    minutes opening the fridge like the internet might be chilling
//    next to the leftover rice." Warm, but fridge-checking is familiar.
// 2. "My backup plan is to unplug the router, apologize to it out
//    loud, and read the shampoo bottle like it just dropped a season
//    finale." Two jokes competing in one sentence.
// 3. "When Wi-Fi dies, I hold my phone toward the ceiling like a lost
//    tourist and ask the houseplants if anyone here knows the
//    password to outside." Surreal, a bit diffuse.
// 4. "When the Wi-Fi dies completely, I open a paper book and keep
//    tapping the characters' faces, waiting for them to zoom in and
//    explain the plot." Sharp and specific, strong runner-up.
// 5. The router-lights/family line below: staring at the blinking
//    router, then reintroducing yourself to your own family like a
//    fresh match, is the most repeatable single idea.
//
// Shipping candidate 5, revised: the first draft said "stare at the
// router lights for a while, then go introduce myself"; sharpening
// it to "until it blinks back" gives the router a reply, "wander
// into the living room" stages the family scene, and "dies
// completely" matches the brief's exact stakes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "When the Wi-Fi dies completely, I stare at the router until it blinks back, then wander into the living room and introduce myself to my family like we just matched.";

// Gate: UTF-8 text of 1 to 240 characters, not only white space.
// Brief limits: exactly one sentence, no links or account names.
const sentenceEnders = line.match(/[.!?]+/g) ?? [];
if (
  line.trim().length === 0 ||
  line.length > 240 ||
  line.includes("\n") ||
  sentenceEnders.length !== 1 ||
  /https?:|www\.|@/.test(line)
) {
  throw new Error(`entry line must be one sentence of 1-240 chars, got ${line.length}`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} chars to ${outPath}: ${line}`);
