'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Compiler } from '@hizollo/hzscript';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import { HzsEditor } from '@/components/hzsEditor';
import { tokenize } from '@/utils/hzscriptTokens';
import styles from '@/styles/Playground.module.css';

const TIME_LIMIT = 3000;
const OUTPUT_LIMIT = 10000;
const DEFAULT_CODE = '<<< "Hello, world!"';
const HASH = '#code=';

function subscribeHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function readHash(): string | null {
  if (!location.hash.startsWith(HASH)) return null;
  try {
    return decodeURIComponent(location.hash.slice(HASH.length));
  } catch {
    return null;
  }
}

interface RunResult {
  output: string;
  note?: string;
  failed?: boolean;
}

export function HZScriptPlayground({ includes }: { includes: Record<string, string> }) {
  const linked = useSyncExternalStore(subscribeHash, readHash, () => null);
  // An edit belongs to the link it started from, so opening another link replaces it
  const [draft, setDraft] = useState<{ linked: string | null; code: string }>();
  const code = draft && draft.linked === linked ? draft.code : linked ?? DEFAULT_CODE;

  const compiler = useMemo(() => new Compiler({ includes }), [includes]);
  const compiled = useMemo(() => compiler.compile(code), [compiler, code]);
  const tokens = useMemo(() => tokenize(code), [code]);
  const errors = compiled.errorMessages.errors;

  const [result, setResult] = useState<RunResult>();
  // Until the first run, show what the page opened with, or an empty program if that does not compile
  const openedJs = useMemo(() => {
    const opened = compiler.compile(linked ?? DEFAULT_CODE);
    return (opened.errorCount ? compiler.compile('') : opened).build.partial;
  }, [compiler, linked]);
  const [ranJs, setRanJs] = useState<string>();
  const js = ranJs ?? openedJs;
  const stopRef = useRef<() => void>(undefined);
  useEffect(() => () => stopRef.current?.(), []);

  function run() {
    stopRef.current?.();
    history.replaceState(null, '', HASH + encodeURIComponent(code));
    setRanJs(errors.length ? js : compiled.build.partial);
    if (errors.length) {
      setResult({ output: compiled.errorMessages.textify, note: `程式有 ${errors.length} 個錯誤，修正後再執行一次`, failed: true });
      return;
    }

    // A worker keeps the page responsive when the program loops forever
    const url = URL.createObjectURL(new Blob([compiled.build.full, '\n;postMessage([_output, _exitCode])'], { type: 'text/javascript' }));
    const worker = new Worker(url);
    const stop = () => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
    };
    const finish = (next: RunResult) => {
      stop();
      setResult(next);
    };
    const timer = setTimeout(() => finish({ output: '', note: '程式超過了執行時間限制（三秒鐘），請檢查迴圈會不會停下來', failed: true }), TIME_LIMIT);
    worker.onmessage = ({ data: [output, exitCode] }: MessageEvent<[string, number]>) => finish({
      output: output.slice(-OUTPUT_LIMIT),
      note: `執行結束，退出代碼 ${exitCode}${output.length > OUTPUT_LIMIT ? `，輸出太長，只顯示最後 ${OUTPUT_LIMIT} 個字元` : ''}`,
      failed: exitCode !== 0,
    });
    worker.onerror = (e) => finish({ output: e.message, failed: true });
    stopRef.current = stop;
    setResult({ output: '', note: '執行中……' });
  }

  return (
    <>
      <div className={styles.playground}>
        <section className={styles.panel} aria-label="程式碼">
          <div className={styles.header}>
            <strong>程式碼</strong>
            {errors.length
              ? <span className={styles.failed}>第 {errors[0].location.line} 行：{errors[0].errorText}{errors.length > 1 && `（共 ${errors.length} 個錯誤）`}</span>
              : <span className={styles.status}>沒有錯誤</span>}
            <button type="button" className={styles.run} title="Ctrl / ⌘ + Enter" onClick={run}>執行</button>
          </div>
          <HzsEditor
            value={code}
            onChange={(next) => setDraft({ linked, code: next })}
            onRun={run}
            tokens={tokens}
            diagnostics={errors.map((e) => e.location)}
          />
        </section>

        <section className={styles.panel} aria-label="執行結果">
          <div className={styles.header}><strong>執行結果</strong></div>
          <div className={styles.result} aria-live="polite">
            {result?.output && <pre>{result.output}</pre>}
            <p className={result?.failed ? styles.failed : styles.status}>{result ? result.note : '按下「執行」，結果就會顯示在這裡'}</p>
          </div>
        </section>
      </div>

      <details className={styles.compiled}>
        <summary>查看編譯後的 JavaScript</summary>
        <SyntaxHighlighter language="javascript" style={atomOneDark} wrapLongLines>{js}</SyntaxHighlighter>
      </details>
    </>
  );
}
