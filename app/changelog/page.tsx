import type { Metadata } from 'next';
import changelog from '@/data/changelog.json';
import { ChangelogSection, type ChangelogSectionProps } from '@/components/changelogTabs';

export const metadata: Metadata = {
  title: '更新日誌',
  description: '這是 HiZollo 的更新日誌，來回顧 HiZollo 的歷史吧！',
};

type RawEntry = {
  date: [number, number, number];
  data: Array<string | unknown[]>;
};

export default function Changelog() {
  const sections: ChangelogSectionProps[] = Object.entries(changelog).map(([name, group]) => {
    const record = group as Record<string, unknown>;
    const prefix = (record.prefix as string) ?? '';
    const versions = Object.keys(record)
      .filter((k) => k !== 'prefix')
      .sort((a, b) => (a > b ? -1 : 1))
      .map((key) => ({ key, entry: record[key] as RawEntry })) as ChangelogSectionProps['versions'];
    return { name, prefix, versions };
  });

  return (
    <>
      <h1>HiZollo 的更新日誌</h1>
      這是 HiZollo 的更新日誌，你可以在這裡看到 HiZollo 歷來所有更新內容及更新時間。
      {sections.map((section) => (
        <ChangelogSection key={section.name} {...section} />
      ))}
    </>
  );
}
