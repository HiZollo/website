'use client';

import { Fragment, useState, type ReactNode } from 'react';
import { useDiscordOptions, type DiscordRole } from './context';
import { formatDiscordTimestamp, useIsMounted, useResolvedTimeZone } from './time';
import styles from './Discord.module.css';
import { DiscordImage } from './image';

interface MentionMaps {
  roles: Record<string, DiscordRole>;
  channels: Record<string, string>;
  users: Record<string, string>;
  timeZone?: string;
}

function DiscordTimestamp({ unix, style = 'f', timeZone }: { unix: number; style?: string; timeZone?: string }) {
  const resolvedTimeZone = useResolvedTimeZone(timeZone);
  const mounted = useIsMounted();
  if (!resolvedTimeZone || (style === 'R' && !mounted)) return null;
  const formatted = formatDiscordTimestamp(unix, style, resolvedTimeZone);
  if (!formatted) return <>{`<t:${unix}:${style}>`}</>;
  return (
    <span className={styles.timestampChip} data-tooltip={formatted.title} tabIndex={0}>
      {formatted.label}
    </span>
  );
}

function DiscordSpoiler({ children }: { children: ReactNode }) {
  const [revealed, setRevealed] = useState(false);
  // tabIndex -1 keeps keyboard focus in place after revealing
  if (revealed) return <span className={`${styles.spoiler} ${styles.spoilerRevealed}`} tabIndex={-1}>{children}</span>;
  return (
    <span
      className={styles.spoiler}
      onClick={() => setRevealed(true)}
      role="button"
      tabIndex={0}
      aria-label="顯示劇透內容"
      onKeyDown={(e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        setRevealed(true);
      }}
    >
      {children}
    </span>
  );
}

// Source pattern without /g; instantiated per call so recursive parseInline never clobbers lastIndex
const INLINE_SOURCE =
  /(`[^`]+`)|<t:(-?\d+)(?::([tTdDfFR]))?>|<\/([a-zA-Z0-9 _-]+):(\d+)>|<(a?):(\w+):(\d+)>|<@&(\d+)>|<@!?(\d+)>|\\?<#(\d+)>|(@everyone|@here)|\[([^\]]+)\]\(<?(https?:\/\/[^\s>)]+)>?\)|<(https?:\/\/[^>]+)>|(https?:\/\/[^\s<>"')）\]】，。、；：！？「」『』《》“”‘’]+)|(\|\|[\s\S]+?\|\|)|(\*\*\*[^*]+\*\*\*)|(\*\*[^*]+\*\*)|(__[^_]+__)|(~~[^~]+~~)|(\*[^*\n]+\*)|(_[^_\n]+_\b)/.source;

function parseInline(text: string, keyPrefix: string, maps: MentionMaps): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  const re = new RegExp(INLINE_SOURCE, 'g');

  while ((match = re.exec(text)) !== null) {
    if (match.index > last) out.push(text.slice(last, match.index));
    const k = `${keyPrefix}-${match.index}`;
    const [
      ,
      inlineCode,
      tsUnix,
      tsStyle,
      cmdName,
      ,
      emojiAnimated,
      emojiName,
      emojiId,
      roleId,
      userId,
      channelId,
      specialMention,
      linkLabel,
      linkHref,
      angleUrl,
      bareUrl,
      spoiler,
      boldItalic,
      bold,
      underline,
      strike,
      italicStar,
      italicUnder,
    ] = match;

    if (inlineCode) {
      out.push(<code key={k} className={styles.inlineCode}>{inlineCode.slice(1, -1)}</code>);
    } else if (tsUnix) {
      out.push(<DiscordTimestamp key={k} unix={Number(tsUnix)} style={tsStyle} timeZone={maps.timeZone} />);
    } else if (cmdName) {
      out.push(<span key={k} className={styles.mention}>/{cmdName}</span>);
    } else if (emojiName && emojiId) {
      out.push(
        <DiscordImage
          key={k}
          className={styles.emoji}
          src={`https://cdn.discordapp.com/emojis/${emojiId}.${emojiAnimated ? 'gif' : 'webp'}?size=96`}
          width={96}
          height={96}
          alt={`:${emojiName}:`}
          title={`:${emojiName}:`}
        />
      );
    } else if (roleId) {
      const role = maps.roles[roleId];
      const name = typeof role === 'string' ? role : role?.name ?? roleId;
      const color = typeof role === 'object' ? role?.color : undefined;
      out.push(
        <span
          key={k}
          className={styles.mention}
          style={color ? { '--mention-color': color } as React.CSSProperties : undefined}
        >
          @{name}
        </span>
      );
    } else if (userId) {
      out.push(<span key={k} className={styles.mention}>@{maps.users[userId] ?? userId}</span>);
    } else if (channelId) {
      out.push(<span key={k} className={styles.mention}>#{maps.channels[channelId] ?? channelId}</span>);
    } else if (specialMention) {
      out.push(<span key={k} className={styles.mention}>{specialMention}</span>);
    } else if (linkLabel && linkHref) {
      out.push(<a key={k} href={linkHref} target="_blank" rel="noopener noreferrer">{parseInline(linkLabel, k, maps)}</a>);
    } else if (angleUrl) {
      out.push(<a key={k} href={angleUrl} target="_blank" rel="noopener noreferrer">{angleUrl}</a>);
    } else if (bareUrl) {
      out.push(<a key={k} href={bareUrl} target="_blank" rel="noopener noreferrer">{bareUrl}</a>);
    } else if (spoiler) {
      out.push(<DiscordSpoiler key={k}>{parseInline(spoiler.slice(2, -2), k, maps)}</DiscordSpoiler>);
    } else if (boldItalic) {
      out.push(<strong key={k}><em>{parseInline(boldItalic.slice(3, -3), k, maps)}</em></strong>);
    } else if (bold) {
      out.push(<strong key={k}>{parseInline(bold.slice(2, -2), k, maps)}</strong>);
    } else if (underline) {
      out.push(<u key={k}>{parseInline(underline.slice(2, -2), k, maps)}</u>);
    } else if (strike) {
      out.push(<s key={k}>{parseInline(strike.slice(2, -2), k, maps)}</s>);
    } else if (italicStar) {
      out.push(<em key={k}>{parseInline(italicStar.slice(1, -1), k, maps)}</em>);
    } else if (italicUnder) {
      out.push(<em key={k}>{parseInline(italicUnder.slice(1, -1), k, maps)}</em>);
    }
    last = match.index + match[0].length;
  }

  if (last < text.length) out.push(text.slice(last));
  return out;
}

function parseBlock(text: string, keyPrefix: string, maps: MentionMaps): ReactNode[] {
  const blocks = text.split(/(```[\s\S]*?```)/g);
  const out: ReactNode[] = [];

  blocks.forEach((block, bi) => {
    if (!block) return;
    const bk = `${keyPrefix}-b${bi}`;
    if (block.startsWith('```') && block.endsWith('```')) {
      const inner = block.slice(3, -3).replace(/^[a-zA-Z0-9_-]*\n/, '');
      out.push(<pre key={bk} className={styles.codeBlock}><code>{inner}</code></pre>);
      return;
    }

    const lines = block.split('\n');
    let li = 0;
    while (li < lines.length) {
      const line = lines[li];
      const lk = `${bk}-l${li}`;

      if (/^ *[-*] /.test(line)) {
        const items: ReactNode[] = [];
        while (li < lines.length && /^ *[-*] /.test(lines[li])) {
          const indent = lines[li].search(/[-*]/);
          items.push(
            <li key={`${bk}-ul-${li}`} style={indent ? { marginLeft: `${indent * 0.6}em`, listStyleType: 'circle' } : undefined}>
              {parseInline(lines[li].slice(indent + 2), `${bk}-ul-${li}`, maps)}
            </li>
          );
          li++;
        }
        out.push(<ul key={lk} className={styles.list}>{items}</ul>);
        continue;
      }

      if (/^\d+\. /.test(line)) {
        const items: ReactNode[] = [];
        while (li < lines.length && /^\d+\. /.test(lines[li])) {
          items.push(<li key={`${bk}-ol-${li}`}>{parseInline(lines[li].replace(/^\d+\. /, ''), `${bk}-ol-${li}`, maps)}</li>);
          li++;
        }
        out.push(<ol key={lk} className={styles.list}>{items}</ol>);
        continue;
      }

      const suffix = li < lines.length - 1 ? '\n' : '';
      if (line.startsWith('-# ')) {
        out.push(<div key={lk} className={styles.subtext}>{parseInline(line.slice(3), lk, maps)}</div>);
      } else if (line.startsWith('### ')) {
        out.push(<span key={lk} className={styles.heading3}>{parseInline(line.slice(4), lk, maps)}</span>);
      } else if (line.startsWith('## ')) {
        out.push(<span key={lk} className={styles.heading2}>{parseInline(line.slice(3), lk, maps)}</span>);
      } else if (line.startsWith('# ')) {
        out.push(<span key={lk} className={styles.heading1}>{parseInline(line.slice(2), lk, maps)}</span>);
      } else if (line.startsWith('> ')) {
        out.push(<div key={lk} className={styles.blockquote}>{parseInline(line.slice(2), lk, maps)}</div>);
      } else {
        out.push(<Fragment key={lk}>{parseInline(line, lk, maps)}{suffix}</Fragment>);
      }
      li++;
    }
  });

  return out;
}

export function DiscordMarkdown({
  users,
  timeZone,
  children,
}: {
  users?: Record<string, string>;
  timeZone?: string;
  children?: ReactNode;
}) {
  const ctx = useDiscordOptions();
  const maps: MentionMaps = {
    roles: ctx.roles ?? {},
    channels: ctx.channels ?? {},
    users: { ...ctx.users, ...users },
    timeZone: timeZone ?? ctx.timeZone,
  };
  const list = Array.isArray(children) ? children : [children];
  return (
    <>
      {list.map((child, i) =>
        typeof child === 'string'
          ? <Fragment key={i}>{parseBlock(child, `m${i}`, maps)}</Fragment>
          : <Fragment key={i}>{child}</Fragment>
      )}
    </>
  );
}
