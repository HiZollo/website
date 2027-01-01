import type { Metadata } from 'next';
import Link from 'next/link';
import { HZScriptPlayground } from '@/components/hzscriptPlayground';
import { hzsIncludes } from '@/utils/hzscript';

export const metadata: Metadata = {
  title: 'HiZollo Script 線上測試區',
  description: '這裡是 HiZollo Script 的線上測試區，你可以在這邊測試 HiZollo Script 的全部功能。',
};

export default function HZScriptPage() {
  return (
    <>
      <h1>HiZollo Script 線上測試區</h1>
      <p>第一次使用嗎？可以先看看 <Link href="/tutorials/hzscript">HiZollo Script 使用教學</Link>。</p>
      <HZScriptPlayground includes={hzsIncludes} />
    </>
  );
}
