import type { Metadata } from 'next';
import Link from 'next/link';
import { TutorialWrap } from '@/components/tutorial';

export const metadata: Metadata = {
  title: '使用教學：支援伺服器',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

export default function SupportServer() {
  return (
    <TutorialWrap>
      <h1>支援伺服器</h1>
      <h2>什麼是支援伺服器</h2>
      <p>支援伺服器就是 HiZollo 的官方伺服器「HiZollo Official」，在那裡會提供所有有關 HiZollo 的支援服務。</p>
      <h2>加入</h2>
      <p>
        你可以使用這個連結加入支援伺服器：<Link href="/server">https://hizollo.ddns.net/server</Link><br />
        你也可以點擊本站右上角「相關連結」中的「官方伺服器」，同樣都會連到上方那個網址。
      </p>
      <h2>我可以在那邊做什麼</h2>
      <p>你可以在那邊做的事有：</p>
      <ul>
        <li>基本社交</li>
        <li>為別人提供的建議投票</li>
        <li>得到第一手更新資訊</li>
        <li>打聽到有關下次更新的內容</li>
        <li>參與部分開發中功能的測試</li>
      </ul>
      <p>
        當然，你可以做的也絕對不止這些，這裡的人很多對 HiZollo 的使用方式及秘密都是非常了解的。因此你有任何使用上的問題時，群組內的成員都會很樂意為你解答的，不要猶豫了，趕快<Link href="/server">加入我們</Link>吧！
      </p>
    </TutorialWrap>
  );
}
