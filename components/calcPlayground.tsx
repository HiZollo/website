'use client';

import { useId, useState } from 'react';
import { calc, type CalcResult } from '@/utils/calc';
import { useLinkedCode } from '@/utils/useLinkedCode';
import styles from '@/styles/Playground.module.css';

export function CalcPlayground() {
  const id = useId();
  const { code: formula, setCode: setFormula, save } = useLinkedCode('(1 + 2) * 3 ** 2');
  // Kept until the formula changes, because random functions give a new result each time
  const [last, setLast] = useState<{ formula: string; result: CalcResult }>(() => ({ formula, result: calc(formula) }));
  let result = last.result;
  if (last.formula !== formula) {
    result = calc(formula);
    setLast({ formula, result });
  }

  return (
    <form
      className={styles.panel}
      onSubmit={(e) => {
        e.preventDefault();
        save();
        setLast({ formula, result: calc(formula) });
      }}
    >
      <div className={styles.header}>
        <strong><label htmlFor={id}>算式</label></strong>
        <button className={styles.run}>重新計算</button>
      </div>
      <input
        id={id}
        className={styles.formula}
        value={formula}
        onChange={(e) => setFormula(e.target.value)}
        placeholder="例如 1 + 2 * 3"
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        autoComplete="off"
      />
      <output htmlFor={id} className={styles.answer}>
        {!formula.trim() && <span className={styles.status}>輸入算式，結果就會顯示在這裡</span>}
        {formula.trim() && 'value' in result && <strong>{result.value}</strong>}
        {formula.trim() && 'error' in result && (
          <>
            {/* Apart from the arrow, which can be scrolled out of view in a long formula */}
            <div className={styles.failed}>{result.error}</div>
            {/* An invisible copy of the text before the error keeps the arrow aligned with any character width */}
            <pre aria-hidden>{formula}{'\n'}<span className={styles.spacer}>{formula.slice(0, result.position)}</span>^</pre>
          </>
        )}
      </output>
    </form>
  );
}
