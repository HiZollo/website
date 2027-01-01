import Link from 'next/link';
import React from 'react';
import styles from '@/styles/Cards.module.css';

const TUTORIAL_SECTIONS = [
  {
    title: '基本',
    items: [
      { href: '/tutorials/invite', text: '邀請 HiZollo' },
      { href: '/tutorials/commands', text: '指令清單及一般指令' },
      { href: '/tutorials/command-help', text: '指令用法的查詢' },
    ],
  },
  {
    title: '進階',
    items: [
      { href: '/tutorials/subcommands', text: '指令群組' },
      { href: '/tutorials/command-aliases', text: '指令別名' },
      { href: '/tutorials/subcommand-shortcuts', text: '群組指令捷徑' },
    ],
  },
  {
    title: '特殊',
    items: [
      { href: '/tutorials/hidden-commands', text: '隱藏指令' },
      { href: '/tutorials/official-server', text: '官方伺服器' },
      { href: '/tutorials/calc', text: 'calc 的進階用法' },
    ],
  },
  {
    title: '斜線指令',
    items: [
      { href: '/tutorials/slash-start', text: '開始使用' },
      { href: '/tutorials/slash-help', text: '指令用法的查詢' },
    ],
  },
  {
    title: 'HiZollo Script 入門',
    items: [
      { href: '/tutorials/hzscript', text: '開始使用' },
      { href: '/tutorials/hzscript-basics', text: '輸出與變數' },
      { href: '/tutorials/hzscript-conditions', text: '條件' },
      { href: '/tutorials/hzscript-loops', text: '迴圈' },
      { href: '/tutorials/hzscript-modules', text: '模組' },
      { href: '/tutorials/hzscript-functions', text: '自訂函式' },
    ],
  },
  {
    title: 'HiZollo Script 進階',
    items: [
      { href: '/tutorials/hzscript-more-loops', text: '更多迴圈' },
      { href: '/tutorials/hzscript-more-syntax', text: '更多語法' },
    ],
  },
];

export function TutorialNav() {
  return (
    <nav className={styles.tutorialNav} aria-label="使用教學目錄">
      <div className={styles.tutorialNavHeader}>
        <Link href="/tutorials" className={styles.tutorialNavTitle}>使用教學</Link>
      </div>
      <div className={styles.tutorialNavGrid}>
        {TUTORIAL_SECTIONS.map((section) => (
          <div key={section.title} className={styles.tutorialNavGroup}>
            <div className={styles.tutorialNavGroupTitle}>{section.title}</div>
            <ul className={styles.tutorialNavList}>
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.tutorialNavLink}>
                    {item.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}

export function TutorialWrap({ children }: { children?: React.ReactNode }) {
  return (
    <div className={styles.tutorialLayout}>
      <article>{children}</article>
      <TutorialNav />
    </div>
  );
}
