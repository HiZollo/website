import type { Metadata } from 'next';
import Link from 'next/link';
import { TutorialWrap } from '@/components/tutorial';
import { HelpEmbed, TutorialChat } from '@/components/tutorialDiscord';

export const metadata: Metadata = {
  title: '使用教學：指令別名',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function CommandAliases() {
  return (
    <TutorialWrap>
      <h1>指令別名</h1>
      <h2>一般指令</h2>
      <p>當你在使用 <code>z!help</code> 查詢指令時，你會在某些指令的說明上看到「替代名稱」：</p>
      <TutorialChat command="z!help calc"><HelpEmbed name="calc" /></TutorialChat>
      <p>
        這個替代名稱就是指令的別名，通常會比原本的名稱短，讓你可以更快速、方便的使用 HiZollo 的指令，而不用輸入一長串的名字。舉例來說，這個 calc 指令，除了使用 <code>z!calc</code> 以外，你也能使用 <code>z!c</code> 來執行：
      </p>
      <TutorialChat command="z!c 1+1">{'算式：\n```\n1+1\n```\n結果：\n```\n2\n```'}</TutorialChat>

      <h2>群組指令</h2>
      <p>群組指令也有可能會有別名，一樣可以使用 <code>z!help</code> 查詢，例如 osu 的 user 指令：</p>
      <TutorialChat command="z!help osu user"><HelpEmbed name="osu user" category="資訊" /></TutorialChat>
      <p>
        可以看到，user 指令有個替代名稱 u。而群組名稱本身也可能有別名，可以在<Link href="/commands">指令列表</Link>上查到，例如 osu 的別名是 o，所以你也可以使用 <code>z!o</code> 來呼叫它。所以當你想使用 osu 的 user 指令時，總共可以有以下幾種方式：
      </p>
      <ul>
        <li><code>z!osu user chocomint</code></li>
        <li><code>z!osu u chocomint</code></li>
        <li><code>z!o user chocomint</code></li>
        <li><code>z!o u chocomint</code></li>
      </ul>
      <p>
        這些用法都是合法的，出來的結果也都是一樣的。你可以在群組名稱使用別名，也能在群組指令的名稱使用別名，當然也能同時使用，這可以減低使用群組指令時，要輸入很多東西的麻煩。
      </p>
    </TutorialWrap>
  );
}
