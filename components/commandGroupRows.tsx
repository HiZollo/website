
'use client';

import { Fragment, useState, type ReactNode } from 'react';
import styles from '@/styles/Commands.module.css';

interface GroupDrawerProps {
  mode: 'message' | 'slash';
  name: string;
  description: string;
  aliases?: ReactNode;
  childrenRows: ReactNode;
  childCount: number;
}

export function CommandGroupDrawer({
  mode,
  name,
  description,
  aliases,
  childrenRows,
  childCount,
}: GroupDrawerProps) {
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen((v) => !v);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTableRowElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  };

  if (mode === 'slash') {
    return (
      <>
        <tr
          className={styles.groupRow}
          onClick={toggle}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="button"
          aria-expanded={open}
        >
          <td className={styles.colSlashCmd}>
            <span className={styles.expandBtn}>
              <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}>
                ▸
              </span>
              <code className={styles.code}>/{name}</code>
            </span>
          </td>
          <td className={styles.colSlashDesc}>
            <span>{description}</span>{' '}
            <span className={styles.groupCount}>
              （{childCount} 個子指令）
            </span>
          </td>
        </tr>
        {open && childrenRows}
      </>
    );
  }

  return (
    <>
      <tr
        className={styles.groupRow}
        onClick={toggle}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-expanded={open}
      >
        <td className={styles.colCmd}>
          <span className={styles.expandBtn}>
            <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}>
              ▸
            </span>
            <code className={styles.code}>z!{name}</code>
          </span>
        </td>
        <td className={styles.colAliases}>{aliases}</td>
        <td className={styles.colDesc}>
          <span>{description}</span>{' '}
          <span className={styles.groupCount}>（{childCount} 個子指令）</span>
        </td>
        <td className={styles.colUsage}>
          <span className={styles.muted}>
            {open ? '點擊收合' : '點擊展開'}
          </span>
        </td>
      </tr>
      {open && <Fragment>{childrenRows}</Fragment>}
    </>
  );
}

