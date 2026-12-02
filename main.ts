// CORAL DIVER — make.fun entry program.
// Copies POST.json from the repository root to the output directory,
// exactly as the bounty requires. Nothing else.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? 'out';

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, 'POST.json'), join(outDir, 'POST.json'));
console.log('POST.json copied to', join(outDir, 'POST.json'));
