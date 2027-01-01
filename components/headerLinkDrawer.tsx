'use client';

import Link from 'next/link';
import { useRef, useState, type PointerEvent, type ReactNode } from 'react';
import styles from '@/styles/Layout.module.css';

// Must match the .drawer width in Layout.module.css
const DRAWER_WIDTH = 250;
const TAP_SLOP = 10; // px
const FLICK_SPEED = 0.45; // px per ms

export default function HeaderLinkDrawer() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const [offset, setOffset] = useState<number | null>(null);
  const swipe = useRef<{ x: number; time: number } | null>(null);

  const offsetAt = (dx: number) => Math.min(DRAWER_WIDTH, Math.max(0, (open ? 0 : DRAWER_WIDTH) + dx));

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'touch' && e.isPrimary) swipe.current = { x: e.clientX, time: e.timeStamp };
  };
  const onPointerMove = (e: PointerEvent) => {
    if (swipe.current && e.isPrimary) setOffset(offsetAt(e.clientX - swipe.current.x));
  };
  const onPointerUp = (e: PointerEvent) => {
    if (!swipe.current || !e.isPrimary) return;
    const dx = e.clientX - swipe.current.x;
    const speed = dx / (e.timeStamp - swipe.current.time);
    cancelSwipe();
    if (Math.abs(dx) < TAP_SLOP) return;
    setOpen(Math.abs(speed) > FLICK_SPEED ? speed < 0 : offsetAt(dx) < DRAWER_WIDTH / 2);
  };
  const cancelSwipe = () => {
    swipe.current = null;
    setOffset(null);
  };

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
      <div
        className={open ? styles.drawerOpen : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={cancelSwipe}
      >
        <div className={styles.swipeEdge} />
        <div
          className={styles.backdrop}
          style={offset === null ? undefined : { opacity: 1 - offset / DRAWER_WIDTH, visibility: 'visible', transition: 'none' }}
          onClick={close}
        />
        <nav
          className={styles.drawer}
          style={offset === null ? undefined : { transform: `translateX(${offset}px)`, visibility: 'visible', transition: 'none' }}
          aria-label="行動裝置導覽選單"
        >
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
      </div>
    </>
  );
}

function DrawerGroup({ text, children }: { text: string; children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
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
