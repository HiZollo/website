import type { Metadata } from 'next';
import Link from 'next/link';
import { TutorialWrap } from '@/components/tutorial';
import { HelpEmbed, HiZolloEmbed, TutorialChat } from '@/components/tutorialDiscord';
import { DiscordEmbedField, DiscordEmbedFields } from '@/components/discord';

export const metadata: Metadata = {
  title: '使用教學：指令群組',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function Subcommands() {
  return (
    <TutorialWrap>
      <h1>指令群組</h1>
      <h2>什麼是指令群組</h2>
      <p>
        想想 HiZollo 提供了這麼多功能，難免會有一群性質相似的指令，因此，我們設計出了指令群組，用來將這些相似的指令歸類。<br />
        每個指令群組都會有它的群組名稱，以及若干個群組指令，你可以在<Link href="/commands">指令列表</Link>中的「指令群組」分類中查看所有指令群組。像是 diep 就是一個指令群組，執行時除了要先輸入前綴 <code>z!</code> 以外，還要額外加群組名稱，變成 <code>z!diep</code>。如果你直接把這串文字當成指令送出，就能看到這個指令群組的介紹，以及一個列出所有群組指令的選單：
      </p>
      <TutorialChat command="z!diep"><HelpEmbed name="diep" /></TutorialChat>
      <p>
        從選單選擇一個指令，就能看到它的詳細用法。如果你已經知道指令的名稱，也可以用 <code>z!help</code> 直接查詢：
      </p>
      <TutorialChat command="z!help diep tank"><HelpEmbed name="diep tank" category="資訊" /></TutorialChat>
      <p>
        你也可以在<Link href="/commands">指令列表</Link>的「指令群組」分類中點擊連結查看群組指令列表，例如 diep 群組指令列表就可以在<Link href="/commands/message/diep">這個頁面</Link>看到。
      </p>

      <h2>執行群組指令</h2>
      <p>
        群組指令的執行就像一般指令一樣，只是執行時要在前方加上群組名稱，接下來我們將用 diep 下的 fact 指令來做示範。這個群組的名稱是 diep，而群組指令的名稱是 fact，所以只要執行 <code>z!diep fact</code> 就可以了。<br />
        以實際使用情況來說，看起來就像把群組指令的名稱當作參數給 diep 指令：
      </p>
      <TutorialChat command="z!diep fact">Fallen Booster 是會被伺服器清除者攻擊的。</TutorialChat>
      <p>這樣就成功地執行群組指令了！</p>
      <p>
        有些群組指令也是需要附上參數的，比如說 diep 的 tank，這時的做法跟我們之前執行一般指令可說是一模一樣。群組指令的基本執行模式是 <code>z!diep tank</code>，然後在這後面以空格區分加上參數就好了，使用範例如下：
      </p>
      <TutorialChat command="z!diep tank Sprayer">
        <HiZolloEmbed title="Sprayer（重型機關槍）的基本資料" footer="資料來源：Diep.io 繁中維基">
          Sprayer 直譯為噴霧器，意譯為重型機關槍。他是 Machine Gun 的三種升級之一，但只能在 Machine Gun 45 級時升級，無法再升級到別台坦克。
          <DiscordEmbedFields>
            <DiscordEmbedField fieldTitle="坦克類型" inline>可升級坦克</DiscordEmbedField>
            <DiscordEmbedField fieldTitle="階層" inline>4</DiscordEmbedField>
            <DiscordEmbedField fieldTitle="從何升級" inline>Machine Gun（45 級）</DiscordEmbedField>
            <DiscordEmbedField fieldTitle="坦克 ID" inline>34</DiscordEmbedField>
            <DiscordEmbedField fieldTitle="使用武器" inline>砲管（X2）</DiscordEmbedField>
            <DiscordEmbedField fieldTitle="傷害係數" inline>大砲管：0.7<br />小砲管：0.1</DiscordEmbedField>
            <DiscordEmbedField fieldTitle="更多資訊">
              點擊<a href="https://diepio.fandom.com/zh/wiki/Sprayer">此處</a>以獲得更多資訊
            </DiscordEmbedField>
          </DiscordEmbedFields>
        </HiZolloEmbed>
      </TutorialChat>
      <p>這樣就成功執行帶有參數的群組指令了！</p>
    </TutorialWrap>
  );
}
