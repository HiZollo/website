import type { Metadata } from 'next';
import Link from 'next/link';
import { TutorialWrap } from '@/components/tutorial';

export const metadata: Metadata = {
  title: '使用教學：隱藏指令',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function HiddenCommands() {
  return (
    <TutorialWrap>
      <h1>隱藏指令</h1>
      <h2>什麼是隱藏指令</h2>
      <p>
        隱藏指令是 HiZollo 的一種指令，雖然它們沒有被列在<Link href="/commands">指令列表</Link>上，但 HiZollo 卻會對它們進行回應。目前的隱藏指令一共有三種類別，分別為「偽指令」、「每次回覆」、「概率回覆」。
      </p>
      <h2>偽指令</h2>
      <p>
        偽指令分類指的是「很像一般指令」的隱藏指令，它們大多以前綴（<code>z!</code>）作為觸發開頭。它們的存在多半作為彩蛋，可能是某些指令常見的誤用，也可能是作為一些指令的對照。這類指令在隱藏指令中只佔比較少的一部分。
      </p>
      <h2>每次回覆</h2>
      <p>
        每次回覆是指，去掉偽指令後，每次都會回覆的隱藏指令（因為偽指令也是每次都會回覆）。這類指令的觸發多半是跟 HiZollo 本身有關的字眼，這也是為什麼他每次都會回應你。這類中的某一些指令（通常是那種幾乎每次回答都相同的）會有 2% 機率出現特殊的回覆。
      </p>
      <h2>概率回覆</h2>
      <p>
        概率回覆是隱藏指令的最後一類。這類指令只有總共 40% 的機率會回應你，它們多半是常見語彙，會在聊天室中偶爾出現。這種類型會出現的回應種類分為三種，分別有著不同的觸發機率：
      </p>
      <ul>
        <li>常見：32.3%</li>
        <li>稀有：7%</li>
        <li>史詩：0.7%</li>
      </ul>
      <p>其中，史詩類別多半是很鬧的字，通常可以被一眼辨認出來。</p>
    </TutorialWrap>
  );
}
