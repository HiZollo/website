import { Fragment, type ComponentProps, type ReactNode } from 'react';
import {
  DiscordCommandInput,
  DiscordEmbed,
  DiscordEmbedField,
  DiscordEmbedFields,
  DiscordInteraction,
  DiscordMarkdown,
  DiscordMessage,
  DiscordOption,
  DiscordSelect,
} from '@/components/discord';
import { DiscordMessageWrapper } from '@/components/discordMessageWrapper';
import { COMMAND_CATEGORIES, type CommandEntry } from '@/components/commandInfo';
import type { CommandOptionEntry, OptionTypeName } from '@/data/commandExamples';
import acAvatar from '@/public/avatars/ac.png';
import hizolloAvatar from '@/public/avatars/hizollo.png';

export function TutorialChat({ command, edited, children }: { command: string; edited?: boolean; children: ReactNode }) {
  const slash = command.startsWith('/');
  return (
    <DiscordMessageWrapper>
      {!slash && <DiscordMessage profile="ac">{command}</DiscordMessage>}
      <DiscordMessage
        profile="hizollo"
        edited={edited}
        interaction={slash && <DiscordInteraction profile="ac" command>{command.slice(1)}</DiscordInteraction>}
      >
        <DiscordMarkdown>{children}</DiscordMarkdown>
      </DiscordMessage>
    </DiscordMessageWrapper>
  );
}

export function HiZolloEmbed({ title, footer, children }: { title: string; footer?: string; children: ReactNode }) {
  return (
    <DiscordEmbed
      authorIcon={hizolloAvatar.src}
      authorName={title}
      borderColor="#94B4FA"
      footerIcon={acAvatar.src}
      footer={footer ? `AC0xRPFS001．${footer}` : 'AC0xRPFS001'}
    >
      {children}
    </DiscordEmbed>
  );
}

function findCommand(path: string) {
  const [root, sub] = path.split(' ');
  const category = COMMAND_CATEGORIES.find((c) => c.commands.some((cmd) => cmd.name === root));
  const parent = category?.commands.find((cmd) => cmd.name === root);
  const command = sub ? parent?.children?.find((cmd) => cmd.name === sub) : parent;
  if (!category || !command) throw new Error(`Unknown command in tutorial: ${path}`);
  return { category, command };
}

export function SlashPicker(props: ComponentProps<typeof DiscordCommandInput>) {
  return <DiscordMessageWrapper><DiscordCommandInput {...props} /></DiscordMessageWrapper>;
}

export function SlashInput({
  command: path,
  values = {},
  active,
  suggestions,
}: {
  command: string;
  values?: Record<string, string>;
  active?: string;
  suggestions?: string[];
}) {
  const { command } = findCommand(path);
  const options = command.options ?? [];
  const option = options.find((o) => o.name === active);
  const names = suggestions ?? option?.choices?.map((c) => c.name);
  const shown = options.filter((o) => o.name === active || o.name in values);
  const rest = options.length - shown.length;

  return (
    <SlashPicker
      profile="hizollo"
      title="設定"
      items={names?.map((name) => ({ name }))}
      hint={option ?? { name: `/${path}`, description: command.description }}
    >
      <strong>/{path}</strong>
      {shown.map((o) => <DiscordOption key={o.name} name={o.name} value={values[o.name]} active={o.name === active} />)}
      {!active && rest > 0 && <small>還有其他 {rest} 個選項</small>}
    </SlashPicker>
  );
}

const HELP_TITLE = 'HiZollo 的幫助中心';
const HELP_FOOTER = '使用指令時不須連同 [] 或 <> 一起輸入';

// Same order as the CommandType enum of the bot. Network has no public command, so commands.json leaves it out.
const HELP_CATEGORIES = [
  'Fun', 'Utility', 'SinglePlayerGame', 'MultiPlayerGame', 'Information', 'CommandGroup', 'Contact', 'Network', 'Miscellaneous',
].map((id) => COMMAND_CATEGORIES.find((c) => c.id === id) ?? { id, title: '聯絡網', description: '查看 HiZollo 聯絡網的相關功能' });

export function HelpOverview() {
  return (
    <>
      <HiZolloEmbed title={HELP_TITLE} footer={HELP_FOOTER}>
        <DiscordMarkdown>以下是我的指令列表，你可以使用 `z!help 指令名稱` 或 `/help 指令名稱` 來查看特定指令的使用方法</DiscordMarkdown>
        <DiscordEmbedFields>
          {HELP_CATEGORIES.map((c, i) => (
            <Fragment key={c.id}>
              {/* The bot puts a blank field in the middle of each row, so only two columns show */}
              {i % 2 === 1 && <span />}
              <DiscordEmbedField fieldTitle={`🔹 ${c.title}`} inline>{c.description}</DiscordEmbedField>
            </Fragment>
          ))}
        </DiscordEmbedFields>
      </HiZolloEmbed>
      <DiscordSelect>請選擇一個指令分類</DiscordSelect>
    </>
  );
}

// Group commands (`osu user`) need `category`: commands.json does not have theirs.
export function HelpEmbed({ name, category }: { name: string; category?: string }) {
  const { category: found, command } = findCommand(name);

  return (
    <>
      <HiZolloEmbed title={HELP_TITLE} footer={HELP_FOOTER}>
        <DiscordMarkdown>
          {command.children
            ? `**${name}**\n\n${command.description}\n\n請從下方選單選擇要查看的指令。`
            : `\`${name}\`\n${command.description}\n\n${describe(command, category ?? found.title)}`.trimEnd()}
        </DiscordMarkdown>
      </HiZolloEmbed>
      {command.children && <DiscordSelect>請選擇一個指令</DiscordSelect>}
    </>
  );
}

// Mirrors getDescriptionForCommand / optionsToString in Junior-HiZollo's src/classes/CommandHelpRenderer.ts
function describe(command: CommandEntry, category: string) {
  let text = '';
  if (command.aliases) text += `- 替代名稱：${command.aliases.map((a) => `\`${a}\``).join(', ')}\n`;
  text += `- 分類位置：${category}\n`;
  if (command.options) {
    text += `- 指令參數：\`${command.options.map(optionName).join(' ')}\`\n`;
    for (const option of command.options) {
      text += `  - \`${optionName(option)}\`\n    - 選項說明：${option.description}\n    - 規範型別：${TYPE_NAMES[option.type]}\n`;
      if (option.choices) {
        text += `    - 規範選項：${option.choices.map(({ name, value }) => (name === `${value}` ? `\`${name}\`` : `\`${name}\`/\`${value}\``)).join('．')}\n`;
      }
      if (option.minValue !== undefined || option.maxValue !== undefined) {
        text += `    - 數值範圍：\`${option.minValue !== undefined ? `[${option.minValue}` : '(-∞'}, ${option.maxValue !== undefined ? `${option.maxValue}]` : '∞)'}\`\n`;
      }
    }
  }
  return text;
}

function optionName(option: CommandOptionEntry) {
  const name = option.required ? `[${option.name}]` : `<${option.name}>`;
  return option.repeat ? `${name.replace('%i', '1')} ${name.replace('%i', '2')} ...` : name;
}

const TYPE_NAMES: Partial<Record<OptionTypeName, string>> = {
  string: '字串',
  emoji: '表情符號',
  integer: '整數',
  boolean: '布林值',
  user: '使用者',
  member: '伺服器成員',
  channel: '頻道',
  role: '身分組',
  mentionable: '使用者或身分組',
  number: '數字',
  attachment: '檔案',
};
