import { Tokens, tokenize } from '@hizollo/hzscript';

const UNIT = '  ';

// Only an open raw string swallows the next line, so see what a probe there turns into
export function inRawString(before: string): boolean {
  return tokenize(`${before}\nx`).at(-1)?.token === Tokens.String;
}

// Indentation for a line break between `before` and `after`
export function newlineIndent(before: string, after: string): string {
  // Spaces inside a raw string are part of its content
  if (inRawString(before)) return '';
  const line = before.slice(before.lastIndexOf('\n') + 1);
  const indent = line.match(/^[ \t]*/)?.[0] ?? '';
  const opens = tokenize(line).filter((t) => t.token !== Tokens.Comments).at(-1)?.token === Tokens.LeftBracket;
  const closes = /^[ \t]*\)/.test(after);
  if (opens === closes) return indent;
  return opens ? indent + UNIT : indent.replace(/( {2}|\t)$/, '');
}
