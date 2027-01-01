import type { Metadata } from 'next';
import Link from 'next/link';
import { HzsChat } from '@/components/hzsChat';
import { TutorialWrap } from '@/components/tutorial';
import { TutorialChat } from '@/components/tutorialDiscord';

export const metadata: Metadata = {
  title: '使用教學：開始使用 HiZollo Script',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function HZScript() {
  return (
    <TutorialWrap>
      <h1>開始使用</h1>
      <h2>程式是什麼</h2>
      <p>
        程式就是一張寫給電腦看的待辦清單。你把要做的事一行一行寫下來，電腦就會從第一行開始，照著順序做完。<br />
        HiZollo Script 是 HiZollo 開發團隊設計的程式語言，也就是寫這張清單時使用的文字。寫好之後，可以直接在 Discord 上請 HiZollo 執行。
      </p>
      <p>這系列的教學是寫給從來沒有寫過程式的人看的，你不需要先學會任何東西。</p>

      <h2>執行第一支程式</h2>
      <p>首先，在頻道中輸入 <code>z!hzs</code>，HiZollo 會請你輸入原始碼。原始碼就是程式的內容：</p>
      <TutorialChat command="z!hzs">請輸入你的 HiZollo Script 原始碼</TutorialChat>
      <p>接著在 60 秒內，把下面這一行程式傳到同一個頻道：</p>
      <HzsChat code={'<<< "Hello, world!"'} />
      <p>
        恭喜，你成功執行了第一支程式！<code>{'<<<'}</code> 的意思是「把右邊的東西顯示出來」，所以 HiZollo 就回覆了 Hello, world!。<br />
        最下面的「執行結束」那一行是 HiZollo 附上的執行資訊，現在可以先不用管它。
      </p>

      <h2>改改看</h2>
      <p>學程式最快的方法，就是動手改改看。把雙引號裡面的文字換成你想說的話，再執行一次：</p>
      <HzsChat code={'<<< "我的第一支程式"'} />
      <p>
        每次都要輸入指令有點麻煩，所以我們準備了<Link href="/playground/hzscript">線上測試區</Link>。把程式寫在格子裡，再按下「執行」，就能馬上看到結果。每個範例的右下角都有「在測試區開啟」，點下去就會幫你把程式放好，推薦你改幾個地方，看看會發生什麼事。
      </p>

      <h2>寫錯了怎麼辦</h2>
      <p>寫錯是很正常的事，寫程式的人每天都會遇到，而且也不會弄壞任何東西。例如我們忘記加上雙引號：</p>
      <HzsChat code={'<<< "早安"\n<<< Hello'} />
      <p>這時 HiZollo 不會執行程式，而是告訴你哪裡有問題。看的時候只要注意三個地方：</p>
      <ul>
        <li>最左邊的 <code>2</code>：問題出在第 2 行。</li>
        <li><code>~~~~~</code>：問題出在它上方的文字，也就是 Hello。</li>
        <li>最後面的文字：問題的原因。「變數」是什麼，下一節就會說明。</li>
      </ul>
      <p>
        還有一個很常見的錯誤，是使用了中文輸入法的符號。程式裡的符號都必須是半形的，所以要用 <code>{'"'}</code>，不能用 <code>“</code> 或 <code>「</code>。如果你覺得程式看起來完全正確卻一直出錯，可以先檢查這一點。
      </p>

      <h2>一些小限制</h2>
      <ul>
        <li>程式最多執行 3 秒，超過就會被中止。在<Link href="/tutorials/official-server">官方伺服器</Link>裡則可以執行 15 秒。</li>
        <li>如果顯示的內容太長，只會留下最後 1000 個字。</li>
        <li>在 Discord 上傳送程式時，推薦在程式的前後各加上一行 <code>```</code>，避免某些符號被 Discord 當成文字格式。</li>
      </ul>
      <p>準備好之後，就前往下一節「<Link href="/tutorials/hzscript-basics">輸出與變數</Link>」吧！</p>
    </TutorialWrap>
  );
}
