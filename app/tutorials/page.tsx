import type { Metadata } from 'next';
import { TutorialNav } from '@/components/tutorial';

export const metadata: Metadata = {
  title: '使用教學',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function Tutorials() {
  return (
    <>
      <h1>使用教學</h1>
      <p>這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。</p>
      <TutorialNav />
    </>
  );
}
