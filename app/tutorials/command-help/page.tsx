import type { Metadata } from 'next';
import Link from 'next/link';
import { TutorialWrap } from '@/components/tutorial';
import { HelpEmbed, TutorialChat } from '@/components/tutorialDiscord';

export const metadata: Metadata = {
  title: '使用教學：指令用法的查詢',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function CommandHelp() {
  return (
    <TutorialWrap>
      <h1>指令用法的查詢</h1>
      <h2>使用 <code>z!help</code></h2>
      <p>
        我們不是生下來就會用 HiZollo 的，對吧？所以有不會使用的指令是很正常的。那當有不會使用的指令時，除了盲目的亂試，更好的方法就是使用 HiZollo 提供的功能直接查詢！<br />
        查詢的方法非常簡單，只要使用我們<Link href="/tutorials/commands">上一節</Link>查看清單的 help 指令就好了。上一節我們是直接使用 <code>z!help</code> 查看整個清單，但這個指令也可以附上參數。只要將指令的名稱當作參數附上，就能查詢該指令的用法。例如我們來查詢 calc 指令的用法：
      </p>
      <TutorialChat command="z!help calc"><HelpEmbed name="calc" /></TutorialChat>
      <p>你可以看到結果一共分成了幾個部分：</p>
      <ul>
        <li>最上面的「指令名稱」跟「簡述」</li>
        <li>替代名稱</li>
        <li>分類位置</li>
        <li>指令參數</li>
      </ul>
      <p>
        除此之外，有些指令還會多一個「冷卻時間」。其中指令名稱、簡述跟分類位置是每個指令都一定會有的，但「替代名稱」、「指令參數」和「冷卻時間」不是每個指令都會有，所以不一定會寫。<br />
        當一個指令沒有顯示指令參數時，就代表他只有最基本的使用方式，不用附上任何參數，其他則是沒有顯示那區塊就代表沒有。<br />
        所以使用 <code>z!help</code> 可以很快速且有效的了解一個指令在做什麼，以及怎麼使用，還有更多詳細資訊。
      </p>

      <h2>閱讀指令參數</h2>
      <p>但是，這個指令參數有時候會看起來很複雜，像是 getmsg 指令，在參數上就有著各種括號：</p>
      <TutorialChat command="z!help getmsg"><HelpEmbed name="getmsg" /></TutorialChat>
      <p>這個括號其實代表的是參數位置，表示每個位置要填什麼。舉例來說上面的 getmsg 告訴你，是使用</p>
      <p><code>z!getmsg txt 50</code></p>
      <p>而不是</p>
      <p><code>z!getmsg 50 txt</code></p>
      <p>
        參數下方的「規範型別」告訴你這格只能填入哪種內容；如果有「規範選項」，就代表你只能從列出來的那幾個選項選一個填入，像是上面的格式，就只能填入 <code>txt</code> 或 <code>json</code>；而「數值範圍」則是數字能填的最小值跟最大值。<br />
        而中括號（<code>[]</code>）跟角括號（<code>&lt;&gt;</code>）代表的意思幾乎是一樣的，都只是用來標示參數的順序跟位置，唯一的差別是，使用中括號的參數是<strong>必填</strong>，而角括號則是<strong>非必填</strong>的。看到中括號即表示那個位置是一定得填入，而角括號則不然，可以自由選擇。<br />
        很多人在使用這類指令時會將括號一同填入，請不要這麼做，括號只是用來標示參數位置的。
      </p>
    </TutorialWrap>
  );
}
