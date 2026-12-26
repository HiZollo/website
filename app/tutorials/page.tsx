import type { Metadata } from 'next';
import Link from 'next/link';
import { TutorialNav } from '@/components/tutorial';

export const metadata: Metadata = {
  title: '使用教學',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

const Tutorials = () => {
  return (
    <>
      
      <h1>使用教學</h1>
      這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。
      <TutorialNav />
    </>
  );
}

export default Tutorials;
