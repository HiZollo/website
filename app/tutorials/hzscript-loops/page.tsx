import type { Metadata } from 'next';
import Link from 'next/link';
import { HzsChat } from '@/components/hzsChat';
import { TutorialWrap } from '@/components/tutorial';

export const metadata: Metadata = {
  title: '使用教學：HiZollo Script 的迴圈',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function HZScriptLoops() {
  return (
    <TutorialWrap>
      <h1>迴圈</h1>
      <h2>重複做一件事</h2>
      <p>如果想要顯示 1 到 5，可以寫五行 <code>{'<<<'}</code>。但如果是 1 到 100 呢？重複的事，就交給「迴圈」：</p>
      <HzsChat code={String.raw`[i = 1 -> 5] (
  <<< i <<< " "
)`} />
      <p>中括號 <code>[ ]</code> 裡的 <code>{'i = 1 -> 5'}</code>，意思是「讓 i 從 1 數到 5」。每數一個數字，就會執行一次小括號裡的內容：</p>
      <ol>
        <li>i 是 1，顯示 1 和一個空格。</li>
        <li>i 是 2，顯示 2 和一個空格。</li>
        <li>就這樣一直到 i 是 5，顯示完之後迴圈就結束了。</li>
      </ol>
      <p>
        <code>i</code> 也是一個變數，但迴圈會自動建立它，所以不需要使用 <code>:=</code>。它只能在迴圈的小括號裡使用，名字也可以換成別的。<br />
        把 5 改成 100，就能顯示 1 到 100 了。
      </p>

      <h2>用迴圈來計算</h2>
      <p>小括號裡也可以使用 i 來計算。例如顯示 7 的乘法表：</p>
      <HzsChat code={String.raw`[i = 1 -> 9] (
  <<< "7 x " <<< i <<< " = " <<< 7 * i <<< "\n"
)`} />

      <h2>把數字加起來</h2>
      <p>接下來用迴圈計算 1 + 2 + 3 + 4。想像你面前有一個空的存錢筒，每次迴圈都投錢進去，最後再看總共有多少：</p>
      <HzsChat code={String.raw`total := 0

[i = 1 -> 4] (
  total = total + i
  <<< "投入 " <<< i <<< "，現在有 " <<< total <<< "\n"
)

<<< "總共是 " <<< total`} />
      <p>
        <code>total</code> 就是存錢筒，一開始是 0。還記得 <code>=</code> 是「放進去」嗎？<code>total = total + i</code> 就是把原本的錢加上 i，再放回存錢筒裡。
      </p>
      <p>請注意 <code>total := 0</code> 要寫在迴圈的<strong>前面</strong>。如果寫在迴圈裡面，每一次都會換成新的存錢筒，就加不起來了。</p>

      <h2>迴圈加上條件</h2>
      <p>迴圈裡面也可以放上一節的條件。例如從 1 數到 10，但只顯示偶數：</p>
      <HzsChat code={String.raw`[i = 1 -> 10] (
  { i % 2 == 0 } (
    <<< i <<< " "
  )
)`} />
      <p>每數一個數字，程式就會檢查它是不是偶數，是的話才顯示。看到很多層括號時，可以先看最外層在做什麼，再慢慢往裡面看。</p>

      <h2>試試看</h2>
      <p>
        有一個經典的練習題叫做 FizzBuzz。請從 1 數到 15，遇到 3 的倍數就顯示 Fizz，遇到 5 的倍數就顯示 Buzz，如果同時是 3 和 5 的倍數就顯示 FizzBuzz，其他情況則顯示數字本身。
      </p>
      <p>這題需要用到前面學過的所有東西，想不出來也沒關係，可以先從「遇到 3 的倍數顯示 Fizz，其他顯示數字」開始，再一步一步加上去。</p>
      <details>
        <summary>給我一點提示</summary>
        <p>同時是 3 和 5 的倍數，就是 15 的倍數。另外，條件是從上往下檢查，找到符合的就會停下來，所以想想看哪一個條件要放在最上面。</p>
      </details>
      <details>
        <summary>看看答案</summary>
        <HzsChat code={String.raw`[i = 1 -> 15] (
  { i % 15 == 0 } (
    <<< "FizzBuzz"
  ) / { i % 3 == 0 } (
    <<< "Fizz"
  ) / { i % 5 == 0 } (
    <<< "Buzz"
  ) / (
    <<< i
  )
  <<< "\n"
)`} />
        <p>15 的倍數要最先檢查。如果先檢查 3 的倍數，數到 15 時就會直接顯示 Fizz，不會再往下看了。</p>
      </details>
      <p>
        學會條件和迴圈之後，你就已經能寫出很多程式了！下一節「<Link href="/tutorials/hzscript-modules">模組</Link>」會介紹怎麼使用別人寫好的功能。
      </p>
    </TutorialWrap>
  );
}
