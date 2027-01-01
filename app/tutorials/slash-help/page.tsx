import type { Metadata } from 'next';
import Link from 'next/link';
import { TutorialWrap } from '@/components/tutorial';
import { HelpEmbed, SlashInput, SlashPicker, TutorialChat } from '@/components/tutorialDiscord';

export const metadata: Metadata = {
  title: '使用教學：斜線指令用法的查詢',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function SlashHelp() {
  return (
    <TutorialWrap>
      <h1>指令用法的查詢</h1>
      <h2>斜線指令 vs 訊息指令</h2>
      <p>
        斜線指令與訊息指令（<code>z!</code>）是完全不同的東西。在<Link href="/tutorials/command-help">訊息指令的介紹中</Link>，我們直接推薦你使用 <code>z!help</code> 指令查詢，因為訊息指令十分難一次猜中他的使用方式。<br />
        但斜線指令就不一樣了，Discord 會將選項一一羅列給你進行填寫，即使順序有問題也沒關係，且也不用擔心必填選項沒填到或是填錯格式等問題，只要有錯誤，你的指令就不被允許送出。因此對於斜線指令，是可以透過指令跟選項的名稱、介紹來直接判斷怎麼使用的，相對於訊息指令方便很多。<br />
        但即使如此，還是會有人不會使用，所以我們提供了此教學文件以及 <code>z!help</code> 的斜線版指令：<code>/help</code>
      </p>
      <h2>用法</h2>
      <p><code>/help</code> 的用法就跟訊息版幾乎是一模一樣，他帶有一個選填的選項：</p>
      <SlashPicker
        title="指令符合 /help"
        items={[{ name: '/help', more: '還有其他 1 個選項', description: '顯示 HiZollo 的指令列表或查詢指令用法' }]}
      >
        /help
      </SlashPicker>
      <p>
        這個選項正是要填入指令名稱，只要將想要查詢的指令名稱傳進去就好了。<strong>注意：指令名稱是指 / 後面的那個，不包含 / 本身。</strong>
      </p>
      <SlashInput command="help" active="指令名稱" suggestions={['2048', '8ball', 'announcement', 'avatar', 'bigtwo']} />
      <p>填入一個指令的名稱，按下 Enter 或 Tab 完成：</p>
      <SlashInput command="help" values={{ 指令名稱: 'getmsg' }} />
      <p>接著送出看看：</p>
      <TutorialChat command="/help"><HelpEmbed name="getmsg" /></TutorialChat>
      <p>
        可以看到，結果跟<Link href="/tutorials/command-help">訊息指令版</Link>是一樣的。我們一樣使用中括號（<code>[]</code>）表示必填，角括號（<code>&lt;&gt;</code>）表示非必填，而下面會詳細的講解每個選項的規範內容以及簡短說明。規範內容是指，這個選項只能填入的類別，例如字串就是所有東西都能填，但如果是數字的話就代表你只能填入數字，任何其他的都會被拒絕。而簡短說明則是你可以在填選項時看到的說明，幫助你更加了解這些選項的作用。
      </p>
      <p>當你有辦法讀懂這些時，你就成功學會了怎麼查詢斜線指令的用法了。</p>
    </TutorialWrap>
  );
}
