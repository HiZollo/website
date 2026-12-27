'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Compiler } from '@hizollo/hzscript';
import SyntaxHighlighter from 'react-syntax-highlighter';
import cardStyles from '@/styles/Cards.module.css';

const compiler = new Compiler({
  includes: {
    core: 'code:const node=document.getElementById("hz-result-2");function _start(){if(node)node.innerText="";};function _write(text){if(node)node.innerText+=String(text);};function _end(){}',
  },
  disabledFunctions: ['eval'],
});

export function HZScriptPlayground() {
  const [code, setCode] = useState('<<< "Hello, world!"');
  const [tab, setTab] = useState(0);
  const outputRef = useRef<HTMLPreElement>(null);

  const result = useMemo(() => compiler.compile(code), [code]);

  useEffect(() => {
    if (tab !== 2 || result.errorCount || !outputRef.current) return;
    try {
      // eslint-disable-next-line react-hooks/unsupported-syntax
      eval(result.build.full);
    } catch (e) {
      outputRef.current.innerText = String(e);
    }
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
              {result.errorMessages.textify}
              {'\n'}編譯結束，錯誤數量：{result.errorCount}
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
