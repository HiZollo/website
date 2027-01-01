import type { Metadata } from 'next';
import Link from 'next/link';
import { HzsChat } from '@/components/hzsChat';
import { TutorialWrap } from '@/components/tutorial';

export const metadata: Metadata = {
  title: '使用教學：HiZollo Script 的更多迴圈',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function HZScriptMoreLoops() {
  return (
    <TutorialWrap>
      <h1>更多迴圈</h1>
      <p>這一節的內容比較進階，建議先熟悉<Link href="/tutorials/hzscript-loops">基本的迴圈</Link>再來看。</p>
      <h2>符合條件就繼續</h2>
      <p>之前的迴圈都要先決定好要數到多少，但有時候我們不知道要重複幾次。例如每天花掉一半的錢，幾天後會少於 10 元？這時可以在中括號裡放上條件：</p>
      <HzsChat code={String.raw`money := 100
days := 0

[{ money >= 10 }] (
  money = money / 2
  days = days + 1
)

<<< days <<< " 天後剩下 " <<< money <<< " 元"`} />
      <p>每次重複之前，程式都會檢查一次條件。只要還符合就繼續，不符合就結束。</p>
      <p>使用時請確認條件總有一天會不符合。如果忘記寫 <code>money = money / 2</code>，錢永遠不會變少，迴圈就不會停下來，最後因為超過時間限制而被中止。</p>

      <h2>提早結束</h2>
      <p>在迴圈裡寫上 <code>{'->|'}</code>，可以馬上結束整個迴圈。例如找到第一個 7 的倍數就不用再找了：</p>
      <HzsChat code={String.raw`[i = 50 -> 100] (
  { i % 7 == 0 } (
    <<< "找到了：" <<< i
    ->|
  )
)`} />

      <h2>跳過這一次</h2>
      <p>少了最後那一豎的 <code>{'->'}</code>，則是只跳過這一次，直接前往下一次。例如數到 4 的時候跳過：</p>
      <HzsChat code={String.raw`[i = 1 -> 6] (
  { i == 4 } (
    ->
  )
  <<< i <<< " "
)`} />
      <p>你可以把 <code>|</code> 想成一面牆：<code>{'->'}</code> 是往下一次前進，<code>{'->|'}</code> 則是撞到牆，所以停下來了。</p>

      <h2>一直重複</h2>
      <p>中括號裡只寫一個箭頭的話，迴圈就會永遠重複，所以裡面一定要有 <code>{'->|'}</code> 來結束它。例如一直擲骰子，直到擲出 6 為止：</p>
      <HzsChat code={String.raw`>>> "Math"

[ -> ] (
  dice := randomInt(1, 6)
  <<< dice <<< " "
  { dice == 6 } (
    ->|
  )
)`} />
      <p>下一節是「<Link href="/tutorials/hzscript-more-syntax">更多語法</Link>」，會介紹其他好用的寫法。</p>
    </TutorialWrap>
  );
}
