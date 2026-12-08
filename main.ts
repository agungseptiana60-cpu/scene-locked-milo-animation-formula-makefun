// Scene-Locked: The Milo Animation Formula
// 8 Dec 2026. A studio-ready formula: one locked character sheet, one
// seed, one reference image, one voice and one sound mix, carried
// scene by scene through Milo the Orange Cat and the Rain Lantern.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "SCENE-LOCK: MILO AND THE RAIN LANTERN\n" +
  "CHARACTER: Paste verbatim every scene: Milo, orange tabby, big green eyes, blue knitted scarf. Seed 42 + milo.png, IPAdapter 0.65. Never redesign him.\n" +
  "TEMPLATE: [Pixar 3D, 9:16, 24fps, warm gold] + [Milo lock] + [action] + [sound] --seed 42 --motion 4 --camera push-in.\n" +
  "TOOLS: Midjourney v6 > Runway Gen-4/Kling 2.1, seed 42, CFG 7, 5s/clip > ElevenLabs, one Milo voice > DaVinci, -14 LUFS, LUT Warm Gold.\n" +
  "SOUND: One rain loop + gentle piano + lantern hum, same mix every scene; one voice per character; meow only in his voice ID.\n" +
  "WORKFLOW: 1 lock sheet+seed+voice 2 storyboard 3 stills vs ref 4 video 5 voice+SFX 6 grade, frame-1 check.\n" +
  "S1: Milo walks a rainy street, lantern unlit; rain, low piano.\n" +
  "S2: Lantern lights warm gold, rain turns to sparkles, hum rises, piano lifts.\n" +
  "S3: Milo shares light with friends under one umbrella; rain fades, piano warm.\n" +
  "CHECK: Frame 1 must match ref; if eyes or scarf drift, redo the scene, never patch mid-scene.";

const OUTPUT_PATH = "/output/entry.txt";

// Gate: entry.txt must be UTF-8 text of 1 to 1000 characters.
if ([...ENTRY].length < 1 || [...ENTRY].length > 1000) {
  throw new Error("entry must be 1 to 1000 characters");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
