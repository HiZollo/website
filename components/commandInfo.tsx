import Link from 'next/link';
import { Fragment } from 'react';
import { DiscordMention } from '@/components/discord';
import { CommandGroupDrawer } from '@/components/commandGroupRows';
import raw_commands_data from '@/data/commands.json';
import { getCommandExamples, type CommandOptionEntry, type ExamplePart } from '@/data/commandExamples';
import styles from '@/styles/Commands.module.css';

export interface CommandEntry {
  name: string;
  description: string;
  aliases?: string[];
  options?: CommandOptionEntry[];
  children?: CommandEntry[];
}

export interface CommandCategory {
  id: string;
  title: string;
  description: string;
  commands: CommandEntry[];
}

export interface ExportedCommands {
  generatedFrom: string;
  version: string;
  categories: CommandCategory[];
}

export const commandsData = raw_commands_data as ExportedCommands;
export const COMMAND_CATEGORIES = commandsData.categories;
export const PREFIX = 'z!';

export function getCommandGroups(): CommandEntry[] {
  return COMMAND_CATEGORIES.flatMap((c) => c.commands).filter((c) => !!c.children?.length);
}

export function MessageCommand({ cmd }: { cmd: string }) {
  return <code className={styles.code}>{PREFIX}{cmd}</code>;
}

export function SlashCommand({ cmd }: { cmd: string }) {
  return <code className={styles.code}>/{cmd}</code>;
}

function formatOptionSignature(options?: CommandOptionEntry[]) {
  if (!options?.length) return null;
  return options
    .map((o) => {
      const token = o.required ? `[${o.name}]` : `<${o.name}>`;
      return o.repeat ? `${token.replace(/%i/g, '1')} ${token.replace(/%i/g, '2')} ...` : token;
    })
    .join(' ');
}

function UsageLine({ cmd, parts }: { cmd: string; parts: ExamplePart[] }) {
  const hasArgs = parts.some((p) => (typeof p === 'string' ? p.length > 0 : true));
  return (
    <span className={styles.usageLine}>
      <span>{PREFIX}{cmd}{hasArgs ? ' ' : ''}</span>
      {parts.map((part, i) =>
        typeof part === 'string' ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <DiscordMention key={i}>{part.mention}</DiscordMention>
        )
      )}
    </span>
  );
}

function ModeSwitch({ mode }: { mode: 'message' | 'slash' }) {
  return (
    <div className={styles.toolbar}>
      <nav className={styles.modeSwitch} aria-label="指令類型切換">
        <Link href="/commands/message" className={mode === 'message' ? styles.modeActive : styles.modeLink}>
          訊息指令
        </Link>
        <Link href="/commands/slash" className={mode === 'slash' ? styles.modeActive : styles.modeLink}>
          斜線指令
        </Link>
      </nav>
      <span className={styles.version}>v{commandsData.version}</span>
    </div>
  );
}

function JumpNav() {
  return (
    <nav className={styles.jumpNav} aria-label="指令分類">
      {COMMAND_CATEGORIES.map((cat, i) => (
        <Fragment key={cat.id}>
          {i > 0 && <span className={styles.jumpSep}>·</span>}
          <a href={`#${cat.id}`} className={styles.jumpLink}>
            {cat.title}
          </a>
        </Fragment>
      ))}
    </nav>
  );
}

function renderAliases(aliases: string[] | undefined, fullName: string) {
  if (!aliases?.length) return <span className={styles.muted}>—</span>;
  const prefix = fullName.includes(' ') ? `${fullName.split(' ')[0]} ` : '';
  return (
    <div className={styles.stack}>
      {aliases.map((alias) => (
        <MessageCommand key={alias} cmd={`${prefix}${alias}`} />
      ))}
    </div>
  );
}

function MessageRow({ cmd, fullName, sub }: { cmd: CommandEntry; fullName: string; sub?: boolean }) {
  const sig = formatOptionSignature(cmd.options);
  const examples = getCommandExamples(fullName, cmd.options);

  return (
    <tr className={sub ? styles.subRow : undefined}>
      <td className={`${styles.colCmd} ${sub ? styles.subIndent : ''}`}>
        <MessageCommand cmd={fullName} />
      </td>
      <td className={styles.colAliases}>{renderAliases(cmd.aliases, fullName)}</td>
      <td className={styles.colDesc}>
        <div>{cmd.description}</div>
        {sig && <div className={styles.options}>參數：<code className={styles.code}>{sig}</code></div>}
      </td>
      <td className={styles.colUsage}>
        {examples.length ? (
          <div className={styles.stack}>
            {examples.map((parts, i) => (
              <UsageLine key={i} cmd={fullName} parts={parts} />
            ))}
          </div>
        ) : (
          <span className={styles.muted}>—</span>
        )}
      </td>
    </tr>
  );
}

function SlashRow({ cmd, fullName, sub }: { cmd: CommandEntry; fullName: string; sub?: boolean }) {
  const sig = formatOptionSignature(cmd.options);
  return (
    <tr className={sub ? styles.subRow : undefined}>
      <td className={`${styles.colSlashCmd} ${sub ? styles.subIndent : ''}`}>
        <SlashCommand cmd={fullName} />
      </td>
      <td className={styles.colSlashDesc}>
        <div>{cmd.description}</div>
        {sig && <div className={styles.options}>參數：<code className={styles.code}>{sig}</code></div>}
      </td>
    </tr>
  );
}

export function MessageCommandList() {
  return (
    <>
      <h1>HiZollo 的訊息指令列表</h1>
      <ModeSwitch mode="message" />
      <p className={styles.intro}>
        這個指令列表能用 <MessageCommand cmd="help" /> 取得，且能使用 <MessageCommand cmd="help [指令名稱]" /> 獲得更詳細的說明。
      </p>
      <JumpNav />
      {COMMAND_CATEGORIES.map((cat) => (
        <section key={cat.id} id={cat.id} className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{cat.title}</h2>
            <span className={styles.sectionDesc}>{cat.description}</span>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.colCmd}>指令</th>
                  <th className={styles.colAliases}>替代指令</th>
                  <th className={styles.colDesc}>指令說明</th>
                  <th className={styles.colUsage}>範例</th>
                </tr>
              </thead>
              <tbody>
                {cat.commands.map((cmd) =>
                  cmd.children?.length ? (
                    <CommandGroupDrawer
                      key={cmd.name}
                      mode="message"
                      name={cmd.name}
                      description={cmd.description}
                      aliases={renderAliases(cmd.aliases, cmd.name)}
                      childCount={cmd.children.length}
                      childrenRows={cmd.children.map((child) => (
                        <MessageRow
                          key={`${cmd.name}-${child.name}`}
                          cmd={child}
                          fullName={`${cmd.name} ${child.name}`}
                          sub
                        />
                      ))}
                    />
                  ) : (
                    <MessageRow key={cmd.name} cmd={cmd} fullName={cmd.name} />
                  )
                )}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </>
  );
}

export function SlashCommandList() {
  return (
    <>
      <h1>HiZollo 的斜線指令列表</h1>
      <ModeSwitch mode="slash" />
      <p className={styles.intro}>
        這個指令列表能用 <SlashCommand cmd="help" /> 取得，且能使用 <SlashCommand cmd="help [指令名稱]" /> 獲得更詳細的說明。
      </p>
      <JumpNav />
      {COMMAND_CATEGORIES.map((cat) => (
        <section key={cat.id} id={cat.id} className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{cat.title}</h2>
            <span className={styles.sectionDesc}>{cat.description}</span>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.colSlashCmd}>指令</th>
                  <th className={styles.colSlashDesc}>指令說明</th>
                </tr>
              </thead>
              <tbody>
                {cat.commands.map((cmd) =>
                  cmd.children?.length ? (
                    <CommandGroupDrawer
                      key={cmd.name}
                      mode="slash"
                      name={cmd.name}
                      description={cmd.description}
                      childCount={cmd.children.length}
                      childrenRows={cmd.children.map((child) => (
                        <SlashRow
                          key={`${cmd.name}-${child.name}`}
                          cmd={child}
                          fullName={`${cmd.name} ${child.name}`}
                          sub
                        />
                      ))}
                    />
                  ) : (
                    <SlashRow key={cmd.name} cmd={cmd} fullName={cmd.name} />
                  )
                )}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </>
  );
}

export function CommandGroupList({ group, title }: { group: string; title: string }) {
  const parent = COMMAND_CATEGORIES.flatMap((c) => c.commands).find((c) => c.name === group);
  const children = parent?.children ?? [];

  return (
    <>
      <h1>{title}</h1>
      <Link href="/commands/message" className={styles.backLink}>← 返回訊息指令列表</Link>
      <p className={styles.intro}>
        這個指令列表能用 <MessageCommand cmd={group} /> 取得並獲得更詳細的說明。
      </p>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.colCmd}>指令</th>
              <th className={styles.colAliases}>替代指令</th>
              <th className={styles.colDesc}>指令說明</th>
              <th className={styles.colUsage}>範例</th>
            </tr>
          </thead>
          <tbody>
            {children.map((cmd) => (
              <MessageRow key={cmd.name} cmd={cmd} fullName={`${group} ${cmd.name}`} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
