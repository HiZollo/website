import type { Metadata } from 'next';
import Link from 'next/link';
import { TutorialWrap } from '@/components/tutorial';
import { HelpOverview, TutorialChat } from '@/components/tutorialDiscord';

export const metadata: Metadata = {
  title: '使用教學：指令清單與一般指令',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function Commands() {
  return (
    <TutorialWrap>
      <h1>指令清單與一般指令</h1>
      <h2>指令清單</h2>
      <p>
        當你成功<Link href="/tutorials/invite">邀請 HiZollo</Link> 參與你的派對後，下一步便是開始使用了。<br />
        首先你會需要先叫出 HiZollo 的指令清單，要做到這點，你只需要在頻道中輸入 <code>z!help</code> 就可以了：
      </p>
      <TutorialChat command="z!help"><HelpOverview /></TutorialChat>
      <p>
        這個指令清單上列著 HiZollo 所有的指令分類，從下方的選單選擇一個分類，就能看到裡面的指令。你也可以在<Link href="/commands">指令列表</Link>這頁上查看所有指令更詳細的用法。
      </p>

      <h2>指令使用</h2>
      <p>
        在使用指令時，每個指令都由兩個部分組成，也就是「指令前綴」和「指令名稱」。<br />
        我們拿 ping 指令舉例，「指令前綴」是固定的，也就是 <code>z!</code>，在使用指令時都需要在最前方加上這個，HiZollo 才會知道你在呼叫他的指令。然後你要接上指令名稱，也就是變成 <code>z!ping</code>。請在訊息框輸入這條指令並且發送，恭喜你，你成功執行了一個 HiZollo 的指令！
      </p>
      <TutorialChat command="z!ping" edited>ℹ️｜Pong！機器人延遲為：152 ms，API 延遲為：17 ms</TutorialChat>

      <h2>附上參數</h2>
      <p>
        有些指令在使用上是需要附上「參數」的，例如 choose 指令，當你直接按照上一節方式使用時，會看到以下訊息：
      </p>
      <TutorialChat command="z!choose">請給我兩個以上的選項，不然我是要怎麼選</TutorialChat>
      <p>
        這則訊息告訴你，<code>z!choose</code> 是必須附上參數的指令，參數就是指在基本用法後，使用空格隔開的字串。<br />
        例如 <code>z!choose 參數1 參數2 參數3</code> 這個樣子。至於要怎麼知道一個指令需要哪些參數，會在下一節的「<Link href="/tutorials/command-help">指令用法的查詢</Link>」中說明。
      </p>
      <p>我們來看看附上參數後的樣子：</p>
      <TutorialChat command="z!choose HoneyWorks Hanon Kotoha">我選 Kotoha</TutorialChat>
      <p>這樣一來，你就學會了如何使用必須附上參數的指令了。</p>
    </TutorialWrap>
  );
}
