import { Tokens, tokenize as scan, type DiagnosticLocation, type ScannedToken } from '@hizollo/hzscript';

export type HzsToken = DiagnosticLocation & { type: 'comment' | 'string' | 'number' | 'function' | 'operator' };

const PLAIN = new Set([
  Tokens.LeftBracket, Tokens.RightBracket, Tokens.LeftSquareBracket, Tokens.RightSquareBracket,
  Tokens.LeftCurlyBracket, Tokens.RightCurlyBracket, Tokens.Comma, Tokens.Question, Tokens.At,
]);

export function tokenize(code: string): HzsToken[] {
  return scan(code).flatMap((t, i, all) => {
    const type = classify(t, all[i - 1], all[i + 1]);
    return type ? [{ type, line: t.line, column: t.column, length: t.length }] : [];
  });
}

function classify({ token, value }: ScannedToken, prev?: ScannedToken, next?: ScannedToken): HzsToken['type'] | null {
  if (token === Tokens.Comments) return 'comment';
  if (token === Tokens.Number) return 'number';
  // An unterminated string is an ERROR token, keep its color while typing
  if (token === Tokens.String || (token === Tokens.ERROR && /^R?"/.test(value))) return 'string';
  if (token === Tokens.Identifier) {
    return prev?.token === Tokens.Dollar || next?.token === Tokens.LeftBracket ? 'function' : null;
  }
  if (token === Tokens.Dollar && next?.token === Tokens.Identifier) return 'function';
  // So is an incomplete operator such as a single &
  const unknown = token === Tokens.ERROR && !/^[!&<>]/.test(value);
  return unknown || PLAIN.has(token) ? null : 'operator';
}
