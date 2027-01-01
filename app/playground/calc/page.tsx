import type { Metadata } from 'next';
import Link from 'next/link';
import { CalcPlayground } from '@/components/calcPlayground';

export const metadata: Metadata = {
  title: 'HiZollo 計算機',
  description: '在網頁上計算算式，支援四則運算及各類數學函式，結果和 HiZollo 的 calc 指令一樣。',
};

export default function CalcPage() {
  return (
    <>
      <h1>HiZollo 計算機</h1>
      <p>想知道可以用哪些運算符號和函式嗎？可以看看 <Link href="/tutorials/calc">calc 的使用教學</Link>。</p>
      <CalcPlayground />
    </>
  );
}
