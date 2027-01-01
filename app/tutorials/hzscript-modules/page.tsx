import type { Metadata } from 'next';
import Link from 'next/link';
import { HzsChat } from '@/components/hzsChat';
import { TutorialWrap } from '@/components/tutorial';

export const metadata: Metadata = {
  title: '使用教學：HiZollo Script 的模組',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

const DOCS = 'https://github.com/HiZollo/HiZollo-Script-StdLib/tree/main/docs';

export default function HZScriptModules() {
  return (
    <TutorialWrap>
      <h1>模組</h1>
      <h2>使用別人寫好的功能</h2>
      <p>有些功能自己寫很麻煩，像是擲骰子或是計算平方根。好消息是已經有人寫好了，並且整理成一包一包的「模組」，你只要說一聲就能使用。我們來擲一顆骰子：</p>
      <HzsChat code={String.raw`>>> "Math"

<<< "你擲出了 " <<< randomInt(1, 6)`} />
      <p>這支程式有兩個新東西：</p>
      <ul>
        <li><code>{'>>> "Math"'}</code>：告訴電腦「我要使用 Math 這個模組」。Math 裡放的都是和數學有關的功能。</li>
        <li><code>randomInt(1, 6)</code>：使用 Math 裡一個叫做 randomInt 的功能，它會從 1 到 6 之間隨機選一個整數。</li>
      </ul>
      <p>把程式貼到<Link href="/playground/hzscript">線上測試區</Link>試試看，每次執行的結果都可能不一樣。</p>

      <h2>函式</h2>
      <p>
        像 randomInt 這樣的功能叫做「函式」。你可以把它想成一台機器，把材料放進去，就會得到成品。小括號裡的 1 和 6 就是材料，正式的名稱是「參數」，如果有很多個就用逗號隔開。
      </p>
      <p>函式的結果就和一般的數字一樣，可以放進變數，也可以拿來計算：</p>
      <HzsChat code={String.raw`>>> "Math"

side := sqrt(49)
<<< "面積是 49 的正方形，邊長是 " <<< side <<< "\n"
<<< "周長是 " <<< side * 4`} />
      <p><code>sqrt</code> 是計算平方根的函式，把 49 放進去就會得到 7。</p>

      <h2>更方便的輸出</h2>
      <p>除了 Math 以外，還有一個常用的模組叫做 <code>io</code>。當你要顯示的東西很多時，一直寫 <code>{'<<<'}</code> 會很難閱讀：</p>
      <HzsChat code={String.raw`a := 3
b := 5
<<< a <<< " + " <<< b <<< " = " <<< a + b <<< "\n"`} />
      <p>使用 io 裡的 <code>println</code>，就可以先寫好整句話，再把數字填進去：</p>
      <HzsChat code={String.raw`>>> "io"

a := 3
b := 5
println("%s + %s = %s", a, b, a + b)`} />
      <p>
        句子裡的 <code>%s</code> 就像是填空題的空格，後面的 <code>a</code>、<code>b</code>、<code>a + b</code> 會依照順序填進去。println 也會自動換行，所以不需要加上 <code>\n</code>。
      </p>
      <p>要注意的是，println 的第一個參數一定要是雙引號包起來的句子。只想顯示變數 a 的話，要寫成 <code>{'println("%s", a)'}</code>。如果覺得麻煩，用原本的 <code>{'<<< a'}</code> 就好。</p>

      <h2>常見的錯誤</h2>
      <p>如果忘記寫 <code>{'>>>'}</code> 就使用了模組裡的函式，會看到這樣的訊息：</p>
      <HzsChat code={'println("早安")'} />
      <p>這時請檢查有沒有引入模組，以及函式的名稱有沒有打錯。另外還有幾個規則：</p>
      <ul>
        <li><code>{'>>>'}</code> 必須寫在程式的最前面。</li>
        <li>要使用很多個模組時，一行寫一個，同一個模組不能寫兩次。</li>
        <li>大小寫要完全相同，<code>Math</code> 不能寫成 <code>math</code>。</li>
      </ul>

      <h2>去哪裡找函式</h2>
      <p>
        目前可以使用的模組有 <code>io</code>（輸出）、<code>Math</code>（數學）和 <code>time</code>（時間）。裡面有很多函式，但沒有人會全部背起來，需要的時候再查就好。所有的說明都放在<a href={DOCS} target="_blank" rel="noopener noreferrer">模組文件</a>裡，這種說明書就叫做「文件」。
      </p>
      <p>我們實際查一次看看。假設想要把 3.7 四捨五入：</p>
      <ol>
        <li>這和數學有關，所以打開文件裡的 <code>math.md</code>。</li>
        <li>在網頁中搜尋「四捨五入」，會找到這一行：<br /><code>round(a)</code>：四捨五入 a</li>
        <li><code>round</code> 是函式的名稱，小括號裡的 <code>a</code> 代表要放一個參數進去，也就是想要四捨五入的數字。</li>
        <li>寫一支小程式，確認它和你想的一樣：</li>
      </ol>
      <HzsChat code={String.raw`>>> "Math"

<<< round(3.7)`} />
      <p>有時候說明會稍微長一點，例如：</p>
      <p><code>log(a, b)</code>：計算 a 的以 b 為底的對數，其中 b 預設是 10</p>
      <p>
        「b 預設是 10」的意思是 b 可以不寫，不寫就當作 10。所以 <code>log(100)</code> 和 <code>log(100, 10)</code> 是一樣的。<br />
        另外，文件裡還有 Array、State、Map 和 safe 等模組，但 HiZollo 沒有開放使用，寫了會出現「找不到模組」。
      </p>

      <h2>試試看</h2>
      <p>請擲兩顆骰子，顯示兩顆骰子的點數和總和。如果總和大於等於 7，就再顯示「你贏了」，否則顯示「你輸了」。</p>
      <details>
        <summary>看看答案</summary>
        <HzsChat code={String.raw`>>> "io"
>>> "Math"

a := randomInt(1, 6)
b := randomInt(1, 6)
println("%s + %s = %s", a, b, a + b)

{ a + b >= 7 } (
  println("你贏了")
) / (
  println("你輸了")
)`} />
        <p>骰子的點數要先放進變數裡。如果每次都重新寫 <code>randomInt(1, 6)</code>，就會變成重新擲一次骰子，點數會對不起來。</p>
      </details>
      <p>除了使用別人寫好的函式，你也可以自己做一個。下一節「<Link href="/tutorials/hzscript-functions">自訂函式</Link>」就是入門的最後一節了！</p>
    </TutorialWrap>
  );
}
