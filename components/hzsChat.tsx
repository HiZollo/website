import { DiscordInteraction, DiscordMarkdown, DiscordMessage } from '@/components/discord';
import { DiscordMessageWrapper } from '@/components/discordMessageWrapper';
import { PlaygroundLink } from '@/components/playgroundLink';
import { runHzs } from '@/utils/hzscript';

export function HzsChat({ code }: { code: string }) {
  return (
    <DiscordMessageWrapper>
      <DiscordMessage profile="ac"><DiscordMarkdown>{`\`\`\`\n${code}\n\`\`\``}</DiscordMarkdown></DiscordMessage>
      <DiscordMessage profile="hizollo" interaction={<DiscordInteraction profile="ac" reply />}>
        <DiscordMarkdown>{`\`\`\`\n${runHzs(code)}\n\`\`\``}</DiscordMarkdown>
      </DiscordMessage>
      <PlaygroundLink path="hzscript" code={code} />
    </DiscordMessageWrapper>
  );
}
