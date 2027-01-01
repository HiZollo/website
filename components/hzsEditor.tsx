'use client';

import { useId, useRef, type KeyboardEvent } from 'react';
import type { DiagnosticLocation } from '@hizollo/hzscript';
import { inRawString, newlineIndent } from '@/utils/hzscriptIndent';
import type { HzsToken } from '@/utils/hzscriptTokens';
import styles from '@/styles/Playground.module.css';

// execCommand is deprecated, but it is the only way to edit a textarea and keep its undo history
const insert = (text: string) => document.execCommand('insertText', false, text);

export function HzsEditor({ value, onChange, onRun, tokens, diagnostics }: {
  value: string;
  onChange: (value: string) => void;
  onRun: () => void;
  tokens: HzsToken[];
  diagnostics: DiagnosticLocation[];
}) {
  const hintId = useId();
  const tabLeaves = useRef(false);
  const lines = value.split('\n');

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // Safari ends the composition before the Enter that confirms it, and only marks that key with 229
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    const input = e.currentTarget;
    const before = value.slice(0, input.selectionStart);
    const after = value.slice(input.selectionEnd);
    const line = before.slice(before.lastIndexOf('\n') + 1);
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      onRun();
    } else if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const indent = newlineIndent(before, after);
      // The new line gets its own indentation, so drop the spaces it would bring along
      if (line.trim() && !inRawString(before)) input.selectionEnd += after.match(/^[ \t]*/)?.[0].length ?? 0;
      insert(`\n${indent}`);
    } else if (e.key === ')' && /^[ \t]*( {2}|\t)$/.test(line) && !inRawString(before)) {
      e.preventDefault();
      input.selectionStart -= line.endsWith('\t') ? 1 : 2;
      insert(')');
    } else if (e.key === 'Tab' && !e.shiftKey && !tabLeaves.current) {
      e.preventDefault();
      insert('  ');
    }
    tabLeaves.current = e.key === 'Escape';
  }

  return (
    <div className={styles.editor}>
      <div className={styles.gutter} aria-hidden>
        {lines.map((_, i) => <div key={i}>{i + 1}</div>)}
      </div>
      <div className={styles.layers}>
        <pre className={styles.highlight} aria-hidden>
          {lines.map((text, i) => (
            <div key={i}>
              <Line
                text={text}
                tokens={tokens.filter((t) => t.line === i + 1)}
                diagnostics={diagnostics.filter((d) => d.line === i + 1)}
              />
            </div>
          ))}
        </pre>
        <textarea
          className={styles.input}
          aria-label="程式碼"
          aria-describedby={hintId}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => { tabLeaves.current = false; }}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
        />
      </div>
      <span id={hintId} hidden>按 Ctrl 或 Command 加 Enter 執行。Tab 會插入空格，先按 Esc 再按 Tab 可以離開編輯器。</span>
    </div>
  );
}

function Line({ text, tokens, diagnostics }: { text: string; tokens: HzsToken[]; diagnostics: DiagnosticLocation[] }) {
  const covers = (r: DiagnosticLocation, at: number) => r.column - 1 <= at && at < r.column - 1 + r.length;
  const cuts = [...tokens, ...diagnostics].flatMap((r) => [r.column - 1, r.column - 1 + r.length]);
  const points = [...new Set([0, text.length, ...cuts])].filter((p) => p <= text.length).sort((a, b) => a - b);

  return points.slice(0, -1).map((start, i) => {
    const type = tokens.find((t) => covers(t, start))?.type;
    const error = diagnostics.some((d) => covers(d, start));
    return (
      <span key={start} className={`${type ? styles[type] : ''} ${error ? styles.error : ''}`}>
        {text.slice(start, points[i + 1])}
      </span>
    );
  });
}
