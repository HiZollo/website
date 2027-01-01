'use client';

import type { ReactNode } from 'react';
import { useDiscordOptions } from './context';
import { formatMessageTimestamp, useResolvedTimeZone } from './time';
import styles from './Discord.module.css';
import { DiscordImage } from './image';

export function DiscordMessages({ children }: { children?: ReactNode }) {
  return <div className={styles.messages}>{children}</div>;
}

export interface DiscordMessageProps {
  profile?: string;
  author?: string;
  avatar?: string;
  bot?: boolean;
  roleColor?: string;
  timestamp?: string;
  timeZone?: string;
  edited?: boolean;
  interaction?: ReactNode;
  children?: ReactNode;
}

export function DiscordMessage({
  profile,
  author,
  avatar,
  bot,
  roleColor,
  timestamp,
  timeZone,
  edited,
  interaction,
  children,
}: DiscordMessageProps) {
  const { profiles = {}, timeZone: ctxTimeZone } = useDiscordOptions();
  const resolvedTimeZone = useResolvedTimeZone(timeZone ?? ctxTimeZone);
  const p = profile ? profiles[profile] : undefined;
  const resolvedAuthor = author ?? p?.author ?? 'User';
  const resolvedAvatar = avatar ?? p?.avatar ?? '';
  const resolvedBot = bot ?? p?.bot ?? false;
  const resolvedColor = roleColor ?? p?.roleColor;

  return (
    <div className={`${styles.message} ${interaction ? styles.messageWithInteraction : ''}`}>
      {interaction}
      {resolvedAvatar && <DiscordImage className={styles.avatar} src={resolvedAvatar} width={512} height={512} alt={resolvedAuthor} />}
      <div className={styles.header}>
        <span className={styles.author} style={resolvedColor ? { color: resolvedColor } : undefined}>
          {resolvedAuthor}
        </span>
        {resolvedBot && <span className={styles.botTag}>APP</span>}
        {timestamp && resolvedTimeZone && (
          <span className={styles.timestamp}>
            {formatMessageTimestamp(timestamp, resolvedTimeZone)}
          </span>
        )}
      </div>
      <div className={styles.content}>
        {children}
        {edited && <span className={styles.edited}>（已編輯）</span>}
      </div>
    </div>
  );
}

export function DiscordInteraction({
  profile,
  command,
  reply,
  edited,
  children,
}: {
  profile?: string;
  command?: boolean;
  reply?: boolean;
  edited?: boolean;
  children?: ReactNode;
}) {
  const { profiles = {} } = useDiscordOptions();
  const p = profile ? profiles[profile] : undefined;

  return (
    <div className={styles.interaction}>
      {p?.avatar && <DiscordImage className={styles.interactionAvatar} src={p.avatar} width={128} height={128} alt={p.author} />}
      <span className={styles.interactionAuthor} style={p?.roleColor ? { color: p.roleColor } : undefined}>
        {p?.author ?? profile}
      </span>
      {command && (
        <>
          <span>使用了</span>
          <span className={styles.command}>/{children}</span>
        </>
      )}
      {reply && <span>回覆了訊息{edited ? '（已編輯）' : ''}</span>}
      {!command && !reply && children}
    </div>
  );
}

export function DiscordMention({ profile, tooltip, children }: { profile?: string; tooltip?: boolean; children?: ReactNode }) {
  const { profiles = {} } = useDiscordOptions();
  const p = profile ? profiles[profile] : undefined;
  return (
    <span className={styles.mention} tabIndex={tooltip ? 0 : undefined}>
      @{children ?? p?.author ?? profile}
      {tooltip && p && (
        <span className={styles.mentionTooltip}>
          <DiscordImage src={p.avatar} width={128} height={128} alt="" />
          {p.username ?? p.author}
        </span>
      )}
    </span>
  );
}

export function DiscordEmbed({
  authorIcon,
  authorName,
  borderColor,
  thumbnail,
  footerIcon,
  footer,
  children,
}: {
  authorIcon?: string;
  authorName?: string;
  borderColor?: string;
  thumbnail?: string;
  footerIcon?: string;
  footer?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className={styles.embed} style={borderColor ? { borderLeftColor: borderColor } : undefined}>
      <div className={styles.embedBody}>
        {(authorIcon || authorName) && (
          <div className={styles.embedAuthor}>
            {authorIcon && <DiscordImage className={styles.embedAuthorIcon} src={authorIcon} width={96} height={96} alt={authorName ?? ''} />}
            <span>{authorName}</span>
          </div>
        )}
        <div>{children}</div>
      </div>
      {thumbnail && <DiscordImage className={styles.embedThumbnail} src={thumbnail} width={80} height={80} alt="" style={{ objectFit: 'contain' }} />}
      {(footerIcon || footer) && (
        <div className={styles.embedFooter}>
          {footerIcon && <DiscordImage className={styles.embedFooterIcon} src={footerIcon} width={96} height={96} alt="" />}
          <span>{footer}</span>
        </div>
      )}
    </div>
  );
}

export function DiscordEmbedFields({ children }: { children?: ReactNode }) {
  return <div className={styles.embedFields}>{children}</div>;
}

export function DiscordEmbedField({
  fieldTitle,
  inline,
  children,
}: {
  fieldTitle: string;
  inline?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`${styles.embedField} ${inline ? styles.embedFieldInline : ''}`}>
      <div className={styles.embedFieldTitle}>{fieldTitle}</div>
      <div>{children}</div>
    </div>
  );
}

export function DiscordButtons({ children }: { children?: ReactNode }) {
  return <div className={styles.buttons}>{children}</div>;
}

const buttonTypeClass = {
  primary: styles.buttonPrimary,
  secondary: styles.buttonSecondary,
  success: styles.buttonSuccess,
  danger: styles.buttonDanger,
};

export function DiscordButton({
  type = 'primary',
  disabled,
  children,
}: {
  type?: keyof typeof buttonTypeClass;
  disabled?: boolean;
  children?: ReactNode;
}) {
  return (
    <button type="button" className={`${styles.button} ${buttonTypeClass[type]}`} disabled={disabled}>
      {children}
    </button>
  );
}

export function DiscordSelect({ children }: { children?: ReactNode }) {
  return <div className={styles.select}>{children}</div>;
}

export function DiscordCommandInput({
  title,
  items,
  hint,
  profile,
  children,
}: {
  title?: string;
  items?: { name: string; options?: string[]; more?: string; description?: string }[];
  hint?: { name: string; description: string };
  profile?: string;
  children?: ReactNode;
}) {
  const { profiles = {} } = useDiscordOptions();
  const p = profile ? profiles[profile] : undefined;

  return (
    <div className={styles.commandInput}>
      {items && (
        <div className={styles.suggestions}>
          <div className={styles.suggestionsTitle}>{title}</div>
          {items.map((item) => (
            <div key={item.name} className={styles.suggestion}>
              {/* Without a hint no command is picked yet, so the items are commands rather than options */}
              {!hint && p && <DiscordImage className={styles.suggestionAvatar} src={p.avatar} width={128} height={128} alt="" />}
              <div className={styles.suggestionBody}>
                <div>
                  {item.name}
                  {item.options?.map((option) => <DiscordOption key={option} name={option} />)}
                  {item.more && <span className={styles.suggestionMore}>{item.more}</span>}
                </div>
                {!hint && <div className={styles.suggestionDescription}>{item.description}</div>}
              </div>
              <div className={styles.suggestionDescription}>{hint ? item.description : p?.author}</div>
            </div>
          ))}
        </div>
      )}
      <div className={styles.inputBox}>
        {hint && <div className={styles.inputHint}><strong>{hint.name}</strong>{hint.description}</div>}
        <div className={styles.inputRow}>
          {hint && p && <DiscordImage className={styles.inputAvatar} src={p.avatar} width={128} height={128} alt="" />}
          {children}
        </div>
      </div>
    </div>
  );
}

export function DiscordOption({ name, value, active }: { name: string; value?: ReactNode; active?: boolean }) {
  return (
    <span className={`${styles.option} ${active ? styles.optionActive : ''}`}>
      <span>{name}</span>
      {(value || active) && <span className={styles.optionValue}>{value}</span>}
    </span>
  );
}
