import Link from 'next/link';
import Image, { type StaticImageData } from 'next/image';
import React from 'react';
import styles from '@/styles/Cards.module.css';

export function TutorialNav() {
  return (
    <>
      <hr className={styles.divider} style={{ marginTop: 20 }} />
      <div
        id="tutorial-nav"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          border: '1px solid white',
          maxWidth: 1000,
          margin: '24px auto 0',
          padding: '0 16px',
        }}
      >
        <div style={{ padding: 16 }}>
          <Link href="/tutorials"><strong>使用教學</strong></Link>
          <hr className={styles.divider} style={{ marginTop: 8 }} />
        </div>
        {createTutorialList('基本', [
          { href: '/tutorials/invite', text: '邀請 HiZollo' },
          { href: '/tutorials/commands', text: '指令清單及一般指令' },
          { href: '/tutorials/command-help', text: '指令用法的查詢' },
        ])}
        {createTutorialList('進階', [
          { href: '/tutorials/subcommands', text: '指令群' },
          { href: '/tutorials/command-aliases', text: '指令別名' },
          { href: '/tutorials/subcommand-shortcuts', text: '群組指令捷徑' },
        ])}
        {createTutorialList('特殊', [
          { href: '/tutorials/hidden-commands', text: '隱藏指令' },
          { href: '/tutorials/support-server', text: '支援伺服器' },
          { href: '/tutorials/hzscript', text: 'HiZollo Script' },
        ])}
        {createTutorialList('斜線指令', [
          { href: '/tutorials/slash-start', text: '開始使用' },
          { href: '/tutorials/slash-help', text: '指令用法的查詢' },
          { href: '/tutorials/slash-z-command', text: '斜線 Z 指令' },
        ])}
        {createTutorialList('HiZollo 聯絡網', [
          { href: '/tutorials/guildrop', text: 'HiZollo Guild Drop' },
        ])}
      </div>
    </>
  );
}

interface TutorialListItem {
  href?: string;
  text: string;
}

function createTutorialList(title: string, items: TutorialListItem[]) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      <div style={{ width: '100%', textAlign: 'center', borderRadius: 10, backgroundColor: 'black' }}>
        {title}
      </div>
      <div style={{ padding: 16 }}>
        {items.map((v, i) => (
          <React.Fragment key={i}>
            {i === 0 ? '' : '・'}
            <Link href={v.href ?? '###'}>{v.text}</Link>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

interface TutorialImageProps {
  src: StaticImageData | string;
  alt: string;
  height: number;
}

export function TutorialImage({ src, alt, height }: TutorialImageProps) {
  return (
    <div style={{ margin: '20px 0' }}>
      <Image src={src} alt={alt} width={400} height={height} />
    </div>
  );
}

export function TutorialWrap({ children }: { children?: React.ReactNode }) {
  return <div>{children}</div>;
}
