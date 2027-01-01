import type { Metadata } from 'next';
import Link from 'next/link';
import { DiscordMention } from '@/components/discord';
import { TutorialWrap } from '@/components/tutorial';
import { SlashInput, SlashPicker, TutorialChat } from '@/components/tutorialDiscord';

export const metadata: Metadata = {
  title: '使用教學：開始使用斜線指令',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

const target = <DiscordMention profile="zollo" tooltip />;

export default function SlashStart() {
  return (
    <TutorialWrap>
      <h1>開始使用</h1>
      <h2>斜線指令</h2>
      <p>
        斜線指令是由 Discord 提供機器人開發者與使用者互動的方式之一，透過聊天區域輸入 <code>/指令</code> 並發送來執行指令。你只需輸入 <code>/</code> 並移動至 HiZollo 的區域即可看到全部的指令：
      </p>
      <SlashPicker
        title="Junior HiZollo"
        items={[
          { name: '/8ball', description: '問我一個問題，讓我的神奇 8 號球來指引你的方向' },
          { name: '/announcement', description: '顯示我的官方公告以及更新日誌' },
          { name: '/avatar', description: '查看一位伺服器成員的頭像' },
          { name: '/botinfo', description: '取得我的基本資料' },
          { name: '/bug', description: '向 HiZollo Official 回報錯誤' },
        ]}
      >
        /
      </SlashPicker>
      <p>
        如果你沒有看到指令，就代表你應該是 HiZollo 的早期用戶，或是使用了早期的連結進行邀請，那時的連結還不包含讓 HiZollo 可以註冊斜線指令的權限在。遇到這種狀況，你可以透過<Link href="/invite">重新邀請 HiZollo</Link> 來解決這個問題。如果你都沒有狀況，或是把問題解決了，就可以進入下一步。<br />
        你可以透過輸入 <code>/篩選文字</code> 來過濾出你想要執行的指令，像本例中我們輸入 <code>/ping</code>：
      </p>
      <SlashPicker title="指令符合 /ping" items={[{ name: '/ping', description: '敲一下我的大腿看我的反應時間' }]}>
        /ping
      </SlashPicker>
      <p>接著將此訊息送出後，指令便會傳送給 HiZollo 去執行：</p>
      <TutorialChat command="/ping" edited>ℹ️｜Pong！機器人延遲為：159 ms，API 延遲為：21 ms</TutorialChat>
      <p>恭喜，你成功執行了一個斜線指令！</p>

      <h2>指令清單</h2>
      <p>
        在斜線指令中，一樣有指令清單（<code>/help</code>）的存在。你只需要像上例一樣在文字輸入區域打入 <code>/help</code>，就可以叫出指令清單了！<br />
        另外，你也可以到<Link href="/commands/slash">這裡</Link>看到 HiZollo 的斜線指令列表。
      </p>

      <h2>帶有參數的指令</h2>
      <p>
        上面例子中，我們執行了一個最一般的斜線指令。如果今天要執行帶有參數的斜線指令的話，則需要依項填入參數數值。例如 <code>/throwball</code> 指令：
      </p>
      <SlashPicker
        title="指令符合 /throwball"
        items={[{ name: '/throwball', options: ['目標'], more: '還有其他 1 個選項', description: '朝著一個人用力丟球' }]}
      >
        /throwball
      </SlashPicker>
      <p>
        目標在最前面特別顯示出來，代表它是必填。在斜線指令中，如果必填的參數沒有被填上，Discord 會不讓你送出這個指令。選擇這個指令後，就可以開始填入目標，輸入框的上方會顯示這個選項的說明：
      </p>
      <SlashInput command="throwball" active="目標" />
      <p>填完之後按下 Enter 或 Tab，游標就會移到選項外面：</p>
      <SlashInput command="throwball" values={{ 目標: target }} />
      <p>剩餘的選項通通都是選填，有需要再填即可。本例中我們填入球種，這個選項只能從列出來的項目中選擇：</p>
      <SlashInput command="throwball" values={{ 目標: target }} active="球種" />
      <p>選好之後就會像這樣：</p>
      <SlashInput command="throwball" values={{ 目標: target, 球種: '巧克力球' }} />
      <p>接下來只要送出，即可執行此指令！</p>
      <TutorialChat command="/throwball">你把一顆巧克力球往 Zollo757347 身上丟……</TutorialChat>
      <p>這麼一來，你也學會執行帶有參數的斜線指令了。</p>
    </TutorialWrap>
  );
}
