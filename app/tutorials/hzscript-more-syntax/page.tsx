import type { Metadata } from 'next';
import Link from 'next/link';
import { HzsChat } from '@/components/hzsChat';
import { TutorialWrap } from '@/components/tutorial';

export const metadata: Metadata = {
  title: '使用教學：HiZollo Script 的更多語法',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

const SYNTAX = 'https://github.com/HiZollo/HiZollo-Script-Compiler/blob/main/docs/syntax.md';

export default function HZScriptMoreSyntax() {
  return (
    <TutorialWrap>
      <h1>更多語法</h1>
      <p>這裡整理了一些好用但不一定需要的寫法。每個段落都是獨立的，可以只看有興趣的部分。</p>

      <h2>次方</h2>
      <p><code>^</code> 可以用來計算次方。請注意這和 <Link href="/tutorials/calc">calc 指令</Link>不一樣，calc 的次方是 <code>**</code>：</p>
      <HzsChat code={'<<< 2 ^ 10'} />

      <h2>交換兩個變數</h2>
      <p>在兩個變數中間放上 <code>{'<->'}</code>，就能交換它們的內容：</p>
      <HzsChat code={String.raw`a := 1
b := 2
a <-> b
<<< "a = " <<< a <<< ", b = " <<< b`} />

      <h2>字串裡的特殊符號</h2>
      <p>雙引號是用來表示字串的開頭和結尾，所以不能直接放在字串裡面。想要顯示雙引號時，要在前面加上反斜線，寫成 <code>{'\\"'}</code>：</p>
      <HzsChat code={String.raw`<<< "他說：\"早安\""`} />
      <p>其他常用的還有 <code>\n</code>（換行）和 <code>\\</code>（反斜線本身），完整的列表可以參考<a href={SYNTAX} target="_blank" rel="noopener noreferrer">語法說明</a>。</p>
      <p>如果文字裡有很多特殊符號，或是有很多行，可以改成放在 <code>{'R"('}</code> 和 <code>{')"'}</code> 之間。裡面的所有內容都會照著顯示，連換行也是：</p>
      <HzsChat code={String.raw`<<< R"(他說："早安"
她說："晚安")"`} />

      <h2>讓函式更改外面的變數</h2>
      <p>把變數放進函式時，函式拿到的只是一份影本，所以不管怎麼改，外面的變數都不會變：</p>
      <HzsChat code={String.raw`$double := (n) (
  n = n * 2
)

x := 10
$double(x)
<<< x`} />
      <p>如果在參數的名稱前面加上 <code>*</code>，函式拿到的就會是正本，外面的變數也會跟著改變：</p>
      <HzsChat code={String.raw`$double := (*n) (
  n = n * 2
)

x := 10
$double(x)
<<< x`} />
      <p>這種參數只能放入變數，不能直接放入像 <code>10</code> 這樣的數字。</p>

      <h2>同名的函式</h2>
      <p>只要參數的數量不同，函式就可以使用相同的名字。HiZollo 會看你放了幾個參數，來決定要使用哪一個：</p>
      <HzsChat code={String.raw`$area := (side) (
  $ <- side * side
)
$area := (width, height) (
  $ <- width * height
)

<<< "正方形：" <<< $area(4) <<< "\n"
<<< "長方形：" <<< $area(3, 4)`} />

      <h2>呼叫自己的函式</h2>
      <p>
        函式也可以呼叫自己，這叫做「遞迴」。以階乘為例，4 的階乘是 4 × 3 × 2 × 1，而 3 的階乘是 3 × 2 × 1，所以 4 的階乘就是 4 乘上 3 的階乘。把這個想法直接寫成程式：
      </p>
      <HzsChat code={String.raw`$factorial := (n) (
  { n <= 1 } (
    $ <- 1
  )
  $ <- n * $factorial(n - 1)
)

<<< $factorial(4)`} />
      <p>電腦會這樣計算：</p>
      <ol>
        <li><code>$factorial(4)</code> 是 4 乘上 <code>$factorial(3)</code>，所以要先算 <code>$factorial(3)</code>。</li>
        <li><code>$factorial(3)</code> 是 3 乘上 <code>$factorial(2)</code>，所以要先算 <code>$factorial(2)</code>。</li>
        <li><code>$factorial(2)</code> 是 2 乘上 <code>$factorial(1)</code>，而 <code>$factorial(1)</code> 直接就是 1。</li>
        <li>再一路乘回去：2 × 1 是 2，3 × 2 是 6，4 × 6 是 24。</li>
      </ol>
      <p><code>{'{ n <= 1 }'}</code> 這個條件非常重要，它讓函式知道什麼時候該停下來。如果沒有它，函式會永遠呼叫下去，最後導致程式出錯。</p>

      <h2>查看翻譯後的程式</h2>
      <p>HiZollo Script 在執行前，會先被翻譯成另一種程式語言 JavaScript，這個步驟叫做「編譯」。如果你對翻譯的結果有興趣，可以使用 <code>z!hzs 是</code>，HiZollo 就不會執行程式，而是把翻譯後的檔案傳給你。</p>
      <p>以上就是 HiZollo Script 的大部分語法了。想要了解所有的細節，可以參考<a href={SYNTAX} target="_blank" rel="noopener noreferrer">語法說明</a>。</p>
    </TutorialWrap>
  );
}
