'use client';

import React, { useState } from 'react';
import style from '@/styles/Changelog.module.css';
import cardStyles from '@/styles/Cards.module.css';

type ChangelogTextData = string | ChangelogTextData[];

interface VersionEntry {
  date: [number, number, number];
  data: ChangelogTextData[];
}

export interface ChangelogSectionProps {
  name: string;
  prefix: string;
  versions: Array<{ key: string; entry: VersionEntry }>;
}

function renderChangelogText(items: ChangelogTextData[]): React.ReactNode {
  return items.map((value, index) =>
    typeof value === 'string'
      ? <li className={style['cl-li']} key={index}>{value}</li>
      : <ul className={style['cl-ul']} key={index}>{renderChangelogText(value)}</ul>
  );
}

export function ChangelogSection({ name, prefix, versions }: ChangelogSectionProps) {
  const [selected, setSelected] = useState(versions[0]?.key ?? '');
  const current = versions.find((v) => v.key === selected) ?? versions[0];

  return (
    <section>
      <h2>{name}</h2>
      <div className={cardStyles.tabs} role="tablist" aria-label={name}>
        {versions.map(({ key }) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={selected === key}
            className={`${cardStyles.tab} ${selected === key ? cardStyles.tabActive : ''}`}
            onClick={() => setSelected(key)}
          >
            {prefix}{key}
          </button>
        ))}
      </div>
      {current && (
        <div role="tabpanel" id={`${prefix}${current.key}`} style={{ padding: 24 }}>
          <strong>{current.entry.date[0]} 年 {current.entry.date[1]} 月 {current.entry.date[2]} 日</strong>
          <ul className={style['cl-ul']}>
            {renderChangelogText(current.entry.data)}
          </ul>
        </div>
      )}
    </section>
  );
}
