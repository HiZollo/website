import type { Metadata } from 'next';
import Link from 'next/link';
import { HzsChat } from '@/components/hzsChat';
import { TutorialWrap } from '@/components/tutorial';

export const metadata: Metadata = {
  title: '使用教學：HiZollo Script 的條件',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function HZScriptConditions() {
  return (
    <TutorialWrap>
      <h1>條件</h1>
      <h2>如果……就……</h2>
      <p>到目前為止，程式的每一行都一定會執行。但有些事我們只想在某個情況下才做，例如「如果分數大於等於 60，就顯示及格」。在 HiZollo Script 裡會這樣寫：</p>
      <HzsChat code={String.raw`score := 75

{ score >= 60 } (
  <<< "及格"
)`} />
      <p>它由兩個部分組成：</p>
      <ul>
        <li>大括號 <code>{'{ }'}</code> 裡面是<strong>條件</strong>，也就是要檢查的事。</li>
        <li>小括號 <code>( )</code> 裡面是<strong>符合條件時要做的事</strong>，可以寫很多行。</li>
      </ul>
      <p>
        75 的確大於等於 60，所以會顯示及格。如果把第一行改成 <code>score := 40</code>，就什麼都不會顯示，你可以試試看。<br />
        小括號裡每一行前面的空格可以不加，但加上去會比較容易看出哪些是一起的。
      </p>

      <h2>否則……</h2>
      <p>如果不及格時也想顯示文字，就在後面接上斜線 <code>/</code> 和另一組小括號。斜線可以唸成「否則」：</p>
      <HzsChat code={String.raw`score := 40

{ score >= 60 } (
  <<< "及格"
) / (
  <<< "不及格"
)`} />
      <p>這兩組小括號，每次一定會執行其中一組，而且只會執行一組。</p>

      <h2>更多種情況</h2>
      <p>想要分成三種以上的情況時，可以在斜線後面再放一個條件：</p>
      <HzsChat code={String.raw`score := 75

{ score >= 90 } (
  <<< "優秀"
) / { score >= 60 } (
  <<< "及格"
) / (
  <<< "不及格"
)`} />
      <p>電腦會從上往下檢查：</p>
      <ol>
        <li>75 有大於等於 90 嗎？沒有，往下看。</li>
        <li>75 有大於等於 60 嗎？有，所以顯示「及格」。</li>
        <li>已經找到符合的了，剩下的全部跳過。</li>
      </ol>

      <h2>可以檢查什麼</h2>
      <p>條件可以使用這些符號來比較兩個數字：</p>
      <ul>
        <li><code>{'>'}</code> 大於、<code>{'<'}</code> 小於</li>
        <li><code>{'>='}</code> 大於等於、<code>{'<='}</code> 小於等於</li>
        <li><code>==</code> 等於、<code>!=</code> 不等於</li>
      </ul>
      <p>
        請特別注意，檢查是否相等要用<strong>兩個</strong>等號。只寫一個的話會變成「放進去」，HiZollo 不會提醒你寫錯，但結果會是錯的。
      </p>

      <h2>同時檢查兩件事</h2>
      <p>用 <code>&amp;&amp;</code> 連接兩個條件，代表「而且」，兩邊都要符合才算數。例如 13 歲到 19 歲是青少年：</p>
      <HzsChat code={String.raw`age := 16

{ age >= 13 && age <= 19 } (
  <<< "青少年"
) / (
  <<< "不是青少年"
)`} />
      <p>另外還有 <code>||</code>，代表「或者」，只要其中一邊符合就可以了。</p>

      <h2>小技巧：檢查倍數</h2>
      <p><code>%</code> 可以算出除法的餘數，例如 <code>7 % 2</code> 是 1，因為 7 除以 2 等於 3 餘 1。如果餘數是 0，就代表可以整除，所以能用來檢查一個數字是不是偶數：</p>
      <HzsChat code={String.raw`number := 7

{ number % 2 == 0 } (
  <<< "偶數"
) / (
  <<< "奇數"
)`} />

      <h2>試試看</h2>
      <p>某間店消費滿 500 元就可以折 50 元。請用變數 <code>total</code> 記住消費金額，再顯示實際要付多少錢。可以用 600 和 300 各試一次，看看結果對不對。</p>
      <details>
        <summary>看看答案</summary>
        <HzsChat code={String.raw`total := 600

{ total >= 500 } (
  total = total - 50
)
<<< "要付 " <<< total <<< " 元"`} />
        <p>最後一行寫在小括號外面，所以不管有沒有折扣都會執行。</p>
      </details>
      <p>下一節是「<Link href="/tutorials/hzscript-loops">迴圈</Link>」，我們要讓電腦幫忙做重複的事。</p>
    </TutorialWrap>
  );
}
