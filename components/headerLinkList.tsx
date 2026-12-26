'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import styles from '@/styles/Layout.module.css';

interface MenuItemData {
  href: string;
  label: string;
}

const INFO_ITEMS: MenuItemData[] = [
  { href: '/announcements', label: '官方公告' },
  { href: '/commands', label: '指令列表' },
  { href: '/changelog', label: '更新日誌' },
  { href: '/developers', label: '開發團隊' },
];

const LINK_ITEMS: MenuItemData[] = [
  { href: '/invite', label: '邀請 HiZollo' },
  { href: '/server', label: '官方伺服器' },
  { href: '/playground', label: '線上測試區' },
  { href: '/dst', label: 'DST 頁面' },
  { href: '/repo', label: '網站原始碼' },
];

export default function HeaderLinkList() {
  return (
    <>
      <Link href="/tutorials">使用教學</Link>
      <HeaderMenu id="infos" text="更多資訊" items={INFO_ITEMS} />
      <HeaderMenu id="links" text="相關連結" items={LINK_ITEMS} />
      <Link href="/tos">用戶條款</Link>
    </>
  );
}

function HeaderMenu({ id, text, items }: { id: string; text: string; items: MenuItemData[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      className={styles.dropdown}
      ref={ref}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={styles.navTrigger}
        aria-controls={open ? id : undefined}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {text}
      </button>
      {open && (
        <div className={styles.dropdownPanel}>
          <div id={id} role="menu" className={styles.dropdownMenu}>
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                className={styles.dropdownItem}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
