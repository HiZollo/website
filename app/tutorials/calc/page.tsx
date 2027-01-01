import type { Metadata } from 'next';
import Link from 'next/link';
import { PlaygroundLink } from '@/components/playgroundLink';
import { TutorialWrap } from '@/components/tutorial';
import { HelpEmbed, TutorialChat } from '@/components/tutorialDiscord';
import { calc } from '@/utils/calc';

export const metadata: Metadata = {
  title: '使用教學：calc 的進階用法',
  description: '這裡是 HiZollo 的使用教學，如果你不知道怎麼使用 HiZollo，或是你想發揮 HiZollo 全部的功能，你一定要看這裡。',
};

function CalcChat({ formula }: { formula: string }) {
  const result = calc(formula);
  return (
    <TutorialChat command={`z!calc ${formula}`} footer={<PlaygroundLink path="calc" code={formula} />}>
      {'value' in result
        ? `算式：\n\`\`\`\n${formula}\n\`\`\`\n結果：\n\`\`\`\n${result.value}\n\`\`\``
        : `\`\`\`\n${formula}\n${' '.repeat(result.position)}^ ${result.error}\n\`\`\``}
    </TutorialChat>
  );
}

export default function Calc() {
  return (
    <TutorialWrap>
      <h1>calc 的進階用法</h1>
      <h2>基本運算</h2>
      <p>calc 指令可以幫你計算一整串的算式，只要把算式接在指令後面就可以了。先來看看它的說明：</p>
      <TutorialChat command="z!help calc"><HelpEmbed name="calc" /></TutorialChat>
      <p>算式中可以使用小括號，以及以下的運算符號：</p>
      <ul>
        <li><code>+</code>、<code>-</code>：加、減</li>
        <li><code>*</code>、<code>/</code>：乘、除，也可以寫成 <code>×</code>、<code>÷</code></li>
        <li><code>%</code>：求餘數</li>
        <li><code>**</code>：次方</li>
        <li><code>√</code>：平方根</li>
      </ul>
      <p>計算的順序和數學課教的一樣，先算次方，再算乘除，最後才算加減。你可以點選範例右下角的「在測試區開啟」，到 <Link href="/playground/calc">HiZollo 計算機</Link>改改看：</p>
      <CalcChat formula="(1 + 2) * 3 ** 2" />

      <h2>常數與函式</h2>
      <p>calc 內建了圓周率 <code>pi</code>、自然對數的底數 <code>e</code> 等常數，還有很多數學函式。使用函式時，要把數字放進後面的小括號裡，如果有很多個數字就用逗號隔開。以下是比較常用的函式：</p>
      <ul>
        <li>根號與絕對值：<code>sqrt</code>（平方根）、<code>cbrt</code>（立方根）、<code>abs</code>（絕對值）</li>
        <li>取整數：<code>floor</code>（向下）、<code>ceil</code>（向上）、<code>round</code>（四捨五入）、<code>trunc</code>（捨去小數）</li>
        <li>對數：<code>log</code>（自然對數）、<code>log10</code>、<code>log2</code></li>
        <li>三角函數：<code>sin</code>、<code>cos</code>、<code>tan</code>，前面加上 <code>a</code> 是反三角函數，後面加上 <code>h</code> 是雙曲函數</li>
        <li>整數：<code>gcd</code>（最大公因數）、<code>lcm</code>（最小公倍數）、<code>fact</code>（階乘）</li>
        <li>統計：<code>sum</code>（總和）、<code>avg</code>（平均）、<code>max</code>（最大值）、<code>min</code>（最小值）、<code>stdev</code>（標準差）</li>
        <li>亂數：<code>random</code>（小數）、<code>irandom</code>（整數），例如 <code>irandom(1, 6)</code> 就是擲一顆骰子</li>
      </ul>
      <p>函式和一般的運算可以混著用：</p>
      <CalcChat formula="gcd(12, 18) + max(3, 7, 5)" />

      <h2>進位制與位元運算</h2>
      <p>除了十進位以外，你也可以在數字前面加上 <code>0b</code>、<code>0o</code>、<code>0x</code>，分別代表二進位、八進位和十六進位，計算結果則一律以十進位顯示：</p>
      <CalcChat formula="0b101 + 0xff" />
      <p>如果你需要位元運算，可以使用 <code>&amp;</code>（且）、<code>|</code>（或）、<code>^</code>（互斥或）、<code>~</code>（反轉）、<code>&lt;&lt;</code>（左移）、<code>&gt;&gt;</code> 和 <code>&gt;&gt;&gt;</code>（右移）。</p>

      <h2>常見的錯誤</h2>
      <ul>
        <li>次方是 <code>**</code> 而不是 <code>^</code>。<code>2 ** 3</code> 是 8，但 <code>2 ^ 3</code> 是互斥或，結果是 1。</li>
        <li>乘號不能省略。<code>2pi</code> 要寫成 <code>2 * pi</code>，<code>2(3 + 4)</code> 要寫成 <code>2 * (3 + 4)</code>。</li>
        <li>階乘不能寫成 <code>5!</code>，要寫成 <code>fact(5)</code>。</li>
        <li><code>log</code> 是自然對數，如果你要的是以 10 為底的對數，請使用 <code>log10</code>。</li>
        <li>三角函數使用的單位是弧度。如果要計算 30 度的正弦值，要先換算成弧度，寫成 <code>sin(30 * pi / 180)</code>。</li>
        <li>負號會比次方先算，所以 <code>-2 ** 2</code> 是 4。如果你要的是 -4，請寫成 <code>-(2 ** 2)</code>。</li>
      </ul>

      <h2>看懂錯誤訊息</h2>
      <p>如果算式有問題，HiZollo 會用 <code>^</code> 指出他看不懂的地方，並告訴你原因：</p>
      <CalcChat formula="1 + 2 @ 3" />
      <p>這時只要檢查箭頭指到的位置，修正之後再計算一次就可以了。</p>
    </TutorialWrap>
  );
}
