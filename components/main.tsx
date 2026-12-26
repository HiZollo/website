import Link from 'next/link';
import Image from 'next/image';
import wordmark from '@/public/wordmark.png';
import wordmarkLarge from '@/public/wordmark-large.png';
import type { ReactNode } from 'react';
import HeaderLinkList from './headerLinkList';
import HeaderLinkDrawer from './headerLinkDrawer';
import styles from '@/styles/Layout.module.css';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.wordmarkLarge}>
          <Link href="/">
            <Image src={wordmarkLarge} alt="Junior HiZollo" width={300} priority />
          </Link>
        </div>
        <div className={styles.wordmarkSmall}>
          <Link href="/">
            <Image src={wordmark} alt="Junior HiZollo" width={200} priority />
          </Link>
        </div>
        <div className={styles.spacer} />
        <nav className={styles.desktopNav} aria-label="主導覽列">
          <HeaderLinkList />
        </nav>
        <div className={styles.mobileNav}>
          <HeaderLinkDrawer />
        </div>
      </header>

      <main>{children}</main>

      <div style={{ height: '100px' }} />

      <footer>
        <div className={styles.footerColumns}>
          <div>
            <div className={styles.footerTitle}>Junior HiZollo</div>
            <FooterLink href="/tutorials">使用教學</FooterLink>
            <FooterLink href="/commands">指令列表</FooterLink>
            <FooterLink href="/changelog">更新日誌</FooterLink>
            <FooterLink href="/tos">用戶條款</FooterLink>
          </div>

          <div>
            <div className={styles.footerTitle}>了解我們</div>
            <FooterLink href="/developers">開發團隊</FooterLink>
            <FooterLink href="/blog">開發日誌</FooterLink>
            <FooterLink href="https://github.com/hizollo">Github</FooterLink>
          </div>

          <div>
            <div className={styles.footerTitle}>更多連結</div>
            <FooterLink href="/invite">邀請連結</FooterLink>
            <FooterLink href="/server">官方伺服器</FooterLink>
            <FooterLink href="/playground">線上測試區</FooterLink>
            <FooterLink href="/dst">DST 頁面</FooterLink>
            <FooterLink href="https://top.gg/bot/584677291318312963">Top.gg</FooterLink>
          </div>
        </div>
        <div id="copy">&copy; HiZollo 2019 - {new Date().getFullYear()}</div>
      </footer>
    </>
  );
}

function FooterLink({ children, href }: { children?: ReactNode; href: string }) {
  return <Link href={href}>{children}</Link>;
}
