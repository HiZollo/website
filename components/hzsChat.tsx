import { DiscordInteraction, DiscordMarkdown, DiscordMessage } from '@/components/discord';
import { DiscordMessageWrapper } from '@/components/discordMessageWrapper';
import { runHzs } from '@/utils/hzscript';
import styles from '@/styles/Playground.module.css';

export function HzsChat({ code }: { code: string }) {
  return (
    <DiscordMessageWrapper>
      <DiscordMessage profile="ac"><DiscordMarkdown>{`\`\`\`\n${code}\n\`\`\``}</DiscordMarkdown></DiscordMessage>
      <DiscordMessage profile="hizollo" interaction={<DiscordInteraction profile="ac" reply />}>
        <DiscordMarkdown>{`\`\`\`\n${runHzs(code)}\n\`\`\``}</DiscordMarkdown>
      </DiscordMessage>
      {/* Not next/link: with a hash that matches no element, it scrolls past the page header */}
      <a className={styles.openLink} href={`/playground/hzscript#code=${encodeURIComponent(code)}`}>在測試區開啟 <span aria-hidden>→</span></a>
    </DiscordMessageWrapper>
  );
}
