import type { Metadata } from 'next';
import Link from 'next/link';
import { TutorialWrap } from '@/components/tutorial';
import { HelpEmbed, HiZolloEmbed, TutorialChat } from '@/components/tutorialDiscord';
import { DiscordEmbedField, DiscordEmbedFields, DiscordMention } from '@/components/discord';

export const metadata: Metadata = {
  title: '使用教學：群組指令捷徑',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function SubcommandShortcuts() {
  return (
    <TutorialWrap>
      <h1>群組指令捷徑</h1>
      <h2>使用捷徑</h2>
      <p>
        雖然有<Link href="/tutorials/command-aliases">上一章</Link>的指令別名，但群組指令的使用仍稍嫌不方便，因此我們引進了「群組指令捷徑」，可以讓你像使用一般指令一樣使用群組指令。<br />
        我們先來看一下 <Link href="/commands/message/music">music 指令群組</Link>，裡面有個 join 指令：
      </p>
      <TutorialChat command="z!m"><HelpEmbed name="music" /></TutorialChat>
      <p>
        正常來講必須使用 <code>z!m join</code> 才能使用 music 的 join 指令，但群組指令捷徑允許你直接使用 <code>z!join</code> 來執行。
      </p>
      <TutorialChat command="z!join">{'已加入 `語音聊天室`'}</TutorialChat>

      <h2>原理</h2>
      <p>
        讓我們看看在接收到 <code>z!join</code> 後，HiZollo 到底做了什麼：首先他看到你想要執行 join 指令，便去他的指令庫尋找 join 指令，但是他找不到，這時他會去找所有的指令群組，詢問這些指令群組他們有沒有群組指令叫做 join？而 music 有，於是 HiZollo 就把指令轉交給 music 處理，也就等同於執行 <code>z!music join</code>。<br />
        同理，你也可以使用 <code>z!best</code> 去執行 osu 的 best 指令。
      </p>

      <h2>別名適用原則</h2>
      <p>
        使用捷徑時，是可以使用群組指令的別名的。舉例來說 osu 的 best 指令，有個別名叫做 bp，所以你也可以直接使用 <code>z!bp</code> 來執行這個指令。
      </p>
      <TutorialChat command="z!bp i hate smoothie">
        <HiZolloEmbed title="HiZollo 的 osu! 中心">
          <DiscordEmbedFields>
            <DiscordEmbedField fieldTitle="玩家">I Hate Smoothie</DiscordEmbedField>
            <DiscordEmbedField fieldTitle="譜面名稱">KAZE</DiscordEmbedField>
            <DiscordEmbedField fieldTitle="難度">5.07</DiscordEmbedField>
            <DiscordEmbedField fieldTitle="分數" inline>5063170</DiscordEmbedField>
            <DiscordEmbedField fieldTitle="等第" inline>S+</DiscordEmbedField>
            <span />
            <DiscordEmbedField fieldTitle="Combo" inline>443/443 [FC]</DiscordEmbedField>
            <DiscordEmbedField fieldTitle="準確率" inline>97.39%</DiscordEmbedField>
            <span />
            <DiscordEmbedField fieldTitle="pp">152.982</DiscordEmbedField>
            <DiscordEmbedField fieldTitle="Mods">HD</DiscordEmbedField>
          </DiscordEmbedFields>
        </HiZolloEmbed>
      </TutorialChat>

      <h2>主指令優先原則</h2>
      <p>
        當群組指令的捷徑剛好跟某個主指令的用法相同時，將會優先執行主指令，而非去執行該群組指令。例如 diep 的 server 指令和一般的 server 指令是同名的，所以當你執行 <code>z!server</code> 時，他會執行一般的 server 指令，而非 diep 的 server 指令。
      </p>
      <TutorialChat command="z!server">
        <HiZolloEmbed title="HiZollo Official 的伺服器資訊">
          <DiscordEmbedFields>
            <DiscordEmbedField fieldTitle="伺服器 ID">572733182412193792</DiscordEmbedField>
            <DiscordEmbedField fieldTitle="擁有者"><DiscordMention profile="ac" /></DiscordEmbedField>
            <DiscordEmbedField fieldTitle="成員數量">112</DiscordEmbedField>
          </DiscordEmbedFields>
        </HiZolloEmbed>
      </TutorialChat>
      <p>
        但是，diep 的 server 指令有個別名叫做 discord，所以如果你使用 <code>z!discord</code> 的話，因為沒有叫做 discord 的主指令，所以他就會去執行 diep 的 server 指令。
      </p>
      <TutorialChat command="z!discord">{'以下為 Diep.io 繁中維基的官方伺服器連結：\nhttps://discord.gg/HpCfgrW'}</TutorialChat>

      <h2>用捷徑查詢用法</h2>
      <p>
        <code>z!help</code> 也認得捷徑，所以像是 <code>z!help play</code>，就會直接告訴你 music 的 play 指令要怎麼使用：
      </p>
      <TutorialChat command="z!help play"><HelpEmbed name="music play" category="功能" /></TutorialChat>
    </TutorialWrap>
  );
}
