'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import styles from '@/styles/Layout.module.css';

export default function HeaderLinkDrawer() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className={styles.menuButton}
        aria-label="開啟導覽選單"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
        </svg>
      </button>
      {open && (
        <>
          <div className={styles.backdrop} onClick={close} />
          <nav className={styles.drawer} aria-label="行動裝置導覽選單">
            <Link href="/" className={styles.drawerItem} onClick={close}>首頁</Link>
            <Link href="/announcements" className={styles.drawerItem} onClick={close}>官方公告</Link>
            <Link href="/tutorials" className={styles.drawerItem} onClick={close}>使用教學</Link>
            <DrawerGroup text="更多資訊">
              <Link href="/commands" className={`${styles.drawerItem} ${styles.drawerSubItem}`} onClick={close}>指令列表</Link>
              <Link href="/changelog" className={`${styles.drawerItem} ${styles.drawerSubItem}`} onClick={close}>更新日誌</Link>
              <Link href="/developers" className={`${styles.drawerItem} ${styles.drawerSubItem}`} onClick={close}>開發團隊</Link>
            </DrawerGroup>
            <DrawerGroup text="相關連結">
              <Link href="/invite" className={`${styles.drawerItem} ${styles.drawerSubItem}`} onClick={close}>邀請 HiZollo</Link>
              <Link href="/server" className={`${styles.drawerItem} ${styles.drawerSubItem}`} onClick={close}>官方伺服器</Link>
              <Link href="/dst" className={`${styles.drawerItem} ${styles.drawerSubItem}`} onClick={close}>DST 頁面</Link>
              <Link href="/repo" className={`${styles.drawerItem} ${styles.drawerSubItem}`} onClick={close}>網站原始碼</Link>
            </DrawerGroup>
            <Link href="/tos" className={styles.drawerItem} onClick={close}>用戶條款</Link>
          </nav>
        </>
      )}
    </>
  );
}

function DrawerGroup({ text, children }: { text: string; children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <button
        type="button"
        className={styles.drawerGroupButton}
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
      >
        <span>{text}</span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s ease' }}
        >
          <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
        </svg>
      </button>
      {expanded && <div>{children}</div>}
    </div>
  );
}
