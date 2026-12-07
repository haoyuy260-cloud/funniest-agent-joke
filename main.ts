import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line about AI agents: the setup is the agent's endless
// planning-and-apologizing loop, and the turn lands in the last few words,
// when the agent that did all that preparation forgets what the plan was for.
const JOKE =
  "My agent made a plan, apologized for it, made a better plan — then asked me what the plan was for.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
