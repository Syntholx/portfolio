import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';

const outputText = stripTypeScriptTypes(readFileSync(new URL('./src/i118n/translations.ts', import.meta.url), 'utf8'));
export const { translations } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`
);
