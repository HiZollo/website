'use client';

import { useEffect, useState } from 'react';
import style from '@/styles/Mainpage.module.css';
import cardStyles from '@/styles/Cards.module.css';

import { BasicFunction } from '@/components/mainpageDiscordMessages/basic';
import { SlashFunction } from '@/components/mainpageDiscordMessages/slash';
import { MusicFunction } from '@/components/mainpageDiscordMessages/music';
import { NetworkFunction } from '@/components/mainpageDiscordMessages/network';
import { GamesFunction } from '@/components/mainpageDiscordMessages/games';
import { RateCard } from '@/components/class/RateCard';
import { chunk } from '@/utils/chunkArray';

export interface ReviewStruct {
  avatar: string;
  name: string;
  content: string;
  rate: number;
}

const FUNCTION_TABS = [
  { label: '基本功能', content: <BasicFunction /> },
  { label: '斜線指令', content: <SlashFunction /> },
  { label: '迷你遊戲', content: <GamesFunction /> },
  { label: '音樂功能', content: <MusicFunction /> },
  { label: '跨群聯通', content: <NetworkFunction /> },
];

export function FunctionsTabs() {
  const [value, setValue] = useState(0);

  return (
    <div style={{ width: '100%', minHeight: 600 }}>
      <div className={cardStyles.tabs} role="tablist" aria-label="functions">
        {FUNCTION_TABS.map((tab, i) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            aria-selected={value === i}
            className={`${cardStyles.tab} ${value === i ? cardStyles.tabActive : ''}`}
            onClick={() => setValue(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" style={{ padding: '32px 0' }}>
        {FUNCTION_TABS[value].content}
      </div>
    </div>
  );
}

export function RatesCarousel({ data }: { data: ReviewStruct[] }) {
  const [perPage, setPerPage] = useState(3);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setPerPage(w <= 630 ? 1 : w <= 890 ? 2 : 3);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const pages = [...chunk(data, perPage)];
  const pageCount = pages.length;

  useEffect(() => {
    if (pageCount <= 1) return;
    const interval = perPage === 1 ? 3000 : perPage === 2 ? 4000 : 6000;
    const timer = setInterval(() => setIndex((i) => (i + 1) % pageCount), interval);
    return () => clearInterval(timer);
  }, [pageCount, perPage]);

  if (pageCount === 0) return null;
  const safeIndex = index % pageCount;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      <h1 style={{ padding: '24px 0', margin: 0 }}>用戶評價</h1>
      <div style={{ overflow: 'hidden', width: '100%' }}>
        <div
          style={{
            display: 'flex',
            transform: `translateX(-${safeIndex * 100}%)`,
            transition: 'transform 0.35s cubic-bezier(0.15, 0.3, 0.25, 1)',
          }}
        >
          {pages.map((group, i) => (
            <div className={style.rates} key={i} style={{ minWidth: '100%', gap: 24, boxSizing: 'border-box', padding: '0 12px' }}>
              {group.map((c, j) =>
                new RateCard()
                  .setAvatar(c.avatar)
                  .setName(c.name)
                  .setComment(c.content)
                  .setRates(c.rate)
                  .toJsx(`${c.name}-${i}-${j}`)
              )}
            </div>
          ))}
        </div>
      </div>
      {pageCount > 1 && (
        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          {pages.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`第 ${i + 1} 頁評價`}
              onClick={() => setIndex(i)}
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                background: i === safeIndex ? '#94B4FA' : 'rgba(255,255,255,0.35)',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
