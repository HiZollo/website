import type { Metadata } from 'next';
import Link from 'next/link';
import { HzsChat } from '@/components/hzsChat';
import { TutorialWrap } from '@/components/tutorial';

export const metadata: Metadata = {
  title: '使用教學：HiZollo Script 的自訂函式',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function HZScriptFunctions() {
  return (
    <TutorialWrap>
      <h1>自訂函式</h1>
      <h2>把一段程式取個名字</h2>
      <p>上一節說過，函式就像是一台機器。這一節我們要自己做一台。先從最簡單的開始，做一台會打招呼的機器：</p>
      <HzsChat code={String.raw`$hello := () (
  <<< "早安！\n"
)

$hello()
$hello()`} />
      <p>這支程式分成兩個部分：</p>
      <ul>
        <li>前三行是<strong>製作</strong>機器，名字叫做 <code>$hello</code>，第二組小括號裡是它要做的事。這時還不會顯示任何東西。</li>
        <li>最後兩行是<strong>使用</strong>機器，這個動作叫做「呼叫」。我們呼叫了兩次，所以顯示了兩次早安。</li>
      </ul>
      <p>自己做的函式，名字前面一定要加上 <code>$</code>，製作和呼叫的時候都要。模組裡的函式則不用加。</p>

      <h2>放入材料</h2>
      <p>第一組小括號可以用來接收材料，也就是參數。在裡面取好名字，就能在函式裡使用：</p>
      <HzsChat code={String.raw`$buy := (price, count) (
  <<< "總共 " <<< price * count <<< " 元\n"
)

$buy(80, 3)
$buy(50, 2)`} />
      <p>第一次呼叫時，80 會放進 price，3 會放進 count，第二次則換成 50 和 2。同一段程式只要寫一次，就可以用在不同的數字上。</p>

      <h2>交出成品</h2>
      <p>上面的函式只會把結果顯示出來。如果想要拿結果繼續計算，就要用 <code>{'$ <-'}</code> 把它交出來，這個動作叫做「回傳」：</p>
      <HzsChat code={String.raw`$cost := (price, count) (
  $ <- price * count
)

total := $cost(80, 3) + $cost(50, 2)
<<< "總共 " <<< total <<< " 元"`} />
      <p>
        <code>$cost(80, 3)</code> 會得到 240，<code>$cost(50, 2)</code> 會得到 100，所以加起來是 340。<br />
        要注意的是，函式只要執行到 <code>{'$ <-'}</code> 就會馬上結束，寫在它後面的內容不會被執行。
      </p>

      <h2>試試看</h2>
      <p>請製作一個函式 <code>$bigger</code>，放入兩個數字，回傳比較大的那一個。</p>
      <details>
        <summary>看看答案</summary>
        <HzsChat code={String.raw`$bigger := (a, b) (
  { a > b } (
    $ <- a
  ) / (
    $ <- b
  )
)

<<< $bigger(3, 8)`} />
      </details>

      <h2>最後的挑戰</h2>
      <p>
        質數是除了 1 和自己以外，沒有其他因數的數字。Math 模組裡有一個函式 <code>isPrime(a)</code> 可以判斷 a 是不是質數，而且可以直接當作條件使用。請列出 1 到 50 之間所有的質數，最後再顯示總共有幾個。
      </p>
      <details>
        <summary>給我一點提示</summary>
        <p>用迴圈從 1 數到 50，遇到質數就顯示。至於數量，可以用「迴圈」那一節的存錢筒，每遇到一個質數就投入 1。</p>
      </details>
      <details>
        <summary>看看答案</summary>
        <HzsChat code={String.raw`>>> "Math"

count := 0
[i = 1 -> 50] (
  { isPrime(i) } (
    <<< i <<< " "
    count = count + 1
  )
)
<<< "\n總共有 " <<< count <<< " 個質數"`} />
      </details>
      <p>
        恭喜你完成了 HiZollo Script 的入門教學！接下來可以到<Link href="/playground/hzscript">線上測試區</Link>自由發揮，或是到<Link href="/tutorials/official-server">官方伺服器</Link>分享你的作品。<br />
        如果還想學更多，可以繼續看進階的「<Link href="/tutorials/hzscript-more-loops">更多迴圈</Link>」和「<Link href="/tutorials/hzscript-more-syntax">更多語法</Link>」，不過就算不看，你也已經可以寫出很多東西了。
      </p>
    </TutorialWrap>
  );
}
