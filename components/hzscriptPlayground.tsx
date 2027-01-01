'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Compiler } from '@hizollo/hzscript';
import SyntaxHighlighter from 'react-syntax-highlighter';
import cardStyles from '@/styles/Cards.module.css';

const TIME_LIMIT = 3000;

export function HZScriptPlayground({ includes }: { includes: Record<string, string> }) {
  const [code, setCode] = useState('<<< "Hello, world!"');
  const [tab, setTab] = useState(0);
  const outputRef = useRef<HTMLPreElement>(null);

  const compiler = useMemo(() => new Compiler({ includes }), [includes]);
  const result = useMemo(() => compiler.compile(code), [compiler, code]);

  useEffect(() => {
    const output = outputRef.current;
    if (tab !== 2 || result.errorCount || !output) return;

    // A worker keeps the page responsive when the program loops forever
    const url = URL.createObjectURL(new Blob([result.build.full, '\n;postMessage(_output)'], { type: 'text/javascript' }));
    const worker = new Worker(url);
    const stop = () => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
    };
    const finish = (text: string) => {
      output.innerText = text;
      stop();
    };
    const timer = setTimeout(() => finish('你的程式超過了執行時間限制（三秒鐘），請調整你的程式'), TIME_LIMIT);
    output.innerText = '執行中……';
    worker.onmessage = (e: MessageEvent<string>) => finish(e.data);
    worker.onerror = (e) => finish(e.message);
    return stop;
  }, [tab, result]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
      <div>
        <textarea
          style={{ width: '100%', height: 500, boxSizing: 'border-box', fontFamily: 'monospace', padding: 12 }}
          id="script-input"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
      </div>
      <div>
        <div className={cardStyles.tabs} role="tablist" aria-label="compile-result">
          {['編譯器輸出', '建碼', '執行結果'].map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={tab === i}
              className={`${cardStyles.tab} ${tab === i ? cardStyles.tabActive : ''}`}
              onClick={() => setTab(i)}
            >
              {label}
            </button>
          ))}
        </div>

        <div role="tabpanel" style={{ overflowWrap: 'anywhere', whiteSpace: 'pre-wrap', padding: 10 }}>
          {tab === 0 && (
            <pre>
              {/* HTML drops a newline right after <pre>, which breaks hydration */}
              {result.errorCount > 0 && `${result.errorMessages.textify}\n`}
              編譯結束，錯誤數量：{result.errorCount}
            </pre>
          )}
          {tab === 1 && (
            result.errorCount
              ? <CompileErrorText />
              : (
                <SyntaxHighlighter language="javascript" wrapLongLines>
                  {result.build.full}
                </SyntaxHighlighter>
              )
          )}
          {tab === 2 && (
            result.errorCount
              ? <CompileErrorText />
              : <pre id="hz-result-2" ref={outputRef} />
          )}
        </div>
      </div>
    </div>
  );
}

function CompileErrorText() {
  return <p style={{ fontSize: 25, color: '#FF6666' }}>編譯錯誤！</p>;
}
