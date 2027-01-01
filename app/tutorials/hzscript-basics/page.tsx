import type { Metadata } from 'next';
import Link from 'next/link';
import { HzsChat } from '@/components/hzsChat';
import { TutorialWrap } from '@/components/tutorial';

export const metadata: Metadata = {
  title: '使用教學：HiZollo Script 的輸出與變數',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function HZScriptBasics() {
  return (
    <TutorialWrap>
      <h1>輸出與變數</h1>
      <h2>請電腦算數學</h2>
      <p>上一節我們讓 HiZollo 顯示了一段文字。如果不加雙引號，直接放上算式，HiZollo 就會先算好再顯示：</p>
      <HzsChat code={'<<< 1 + 2'} />
      <p>要是加上雙引號，就會變成普通的文字，不會計算：</p>
      <HzsChat code={'<<< "1 + 2"'} />
      <p>這種用雙引號包起來的文字叫做「字串」。只要記得：<strong>有雙引號就照著顯示，沒有雙引號就拿去計算</strong>。</p>
      <p>
        加、減、乘、除分別是 <code>+</code>、<code>-</code>、<code>*</code>、<code>/</code>，需要先算的部分可以用小括號包起來，例如 <code>(1 + 2) * 3</code>。
      </p>

      <h2>一次顯示很多東西</h2>
      <p>想要同時顯示文字和計算結果的話，把它們用 <code>{'<<<'}</code> 接起來就可以了：</p>
      <HzsChat code={'<<< "1 + 2 = " <<< 1 + 2'} />

      <h2>換行</h2>
      <p>就算把程式寫成兩行，顯示出來的東西還是會黏在一起：</p>
      <HzsChat code={'<<< "早安"\n<<< "晚安"'} />
      <p>想要換行的話，要在文字裡加上 <code>\n</code>。它代表「在這裡換行」，不會真的顯示出來：</p>
      <HzsChat code={String.raw`<<< "早安\n"
<<< "晚安"`} />

      <h2>變數：幫數字取名字</h2>
      <p>假設一份雞排 80 元，我們買了 3 份，可以這樣寫：</p>
      <HzsChat code={String.raw`price := 80
count := 3
<<< price * count`} />
      <p>
        前兩行建立了兩個「變數」。變數就像是貼上標籤的盒子，<code>price := 80</code> 就是準備一個叫做 price 的盒子，並把 80 放進去。之後只要寫出 <code>price</code>，電腦就會打開盒子，拿裡面的數字來用。
      </p>
      <p>這樣做的好處是，程式變得像文章一樣容易閱讀，而且如果雞排漲價了，只要改第一行就好。</p>
      <p>取名字時，只能使用英文字母和數字，而且第一個字不能是數字。大小寫也要一致，<code>price</code> 和 <code>Price</code> 會被當成兩個不同的變數。</p>

      <h2>更換變數的內容</h2>
      <p>盒子裡的數字可以隨時更換。建立的時候用 <code>:=</code>，之後要更換就用 <code>=</code>：</p>
      <HzsChat code={String.raw`money := 100
<<< "原本有 " <<< money <<< " 元\n"

money = 500
<<< "現在有 " <<< money <<< " 元"`} />
      <p>更換時也可以用到變數自己。例如花掉 80 元：</p>
      <HzsChat code={String.raw`money := 100
money = money - 80
<<< money`} />
      <p>
        <code>money = money - 80</code> 在數學課裡看起來很奇怪，但在程式裡，<code>=</code> 不是「等於」，而是「放進去」。電腦會先算出右邊的 <code>money - 80</code>，得到 20，再把 20 放進左邊的 money。這個寫法之後會很常用到。
      </p>

      <h2>常見的錯誤</h2>
      <ul>
        <li>出現「變數未宣告」：還沒有用 <code>:=</code> 建立就拿來用了，或是名字打錯了。</li>
        <li>出現「變數重複宣告」：同一個變數用了兩次 <code>:=</code>。第二次開始要用 <code>=</code>。</li>
        <li>變數只能放數字，不能放字串，所以 <code>{'name := "HiZollo"'}</code> 是不行的。</li>
      </ul>

      <h2>幫自己留言</h2>
      <p>在 <code>#</code> 後面的文字，電腦都會直接跳過。你可以用它來提醒自己這段程式在做什麼，這叫做「註解」：</p>
      <HzsChat code={String.raw`# 計算雞排的總價
price := 80 # 一份的價格
<<< price * 3`} />

      <h2>試試看</h2>
      <p>有一個長方形，寬是 12，高是 5。請用變數記住寬和高，並顯示「面積是 60」，其中的 60 要由程式算出來。</p>
      <details>
        <summary>看看答案</summary>
        <HzsChat code={String.raw`width := 12
height := 5
<<< "面積是 " <<< width * height`} />
      </details>
      <p>完成之後，就前往下一節「<Link href="/tutorials/hzscript-conditions">條件</Link>」，讓程式學會做判斷。</p>
    </TutorialWrap>
  );
}
