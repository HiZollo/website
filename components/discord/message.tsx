'use client';

import type { ReactNode } from 'react';
import { useDiscordOptions } from './context';
import { formatMessageTimestamp, useResolvedTimeZone } from './time';
import styles from './Discord.module.css';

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
      {resolvedAvatar && <img className={styles.avatar} src={resolvedAvatar} alt={resolvedAuthor} />}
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
      {p?.avatar && <img className={styles.interactionAvatar} src={p.avatar} alt={p.author} />}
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

export function DiscordMention({ profile, children }: { profile?: string; children?: ReactNode }) {
  const { profiles = {} } = useDiscordOptions();
  const name = children ?? (profile ? profiles[profile]?.author ?? profile : '');
  return <span className={styles.mention}>@{name}</span>;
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
            {authorIcon && <img className={styles.embedAuthorIcon} src={authorIcon} alt={authorName ?? ''} />}
            <span>{authorName}</span>
          </div>
        )}
        <div>{children}</div>
      </div>
      {thumbnail && <img className={styles.embedThumbnail} src={thumbnail} alt="" />}
      {(footerIcon || footer) && (
        <div className={styles.embedFooter}>
          {footerIcon && <img className={styles.embedFooterIcon} src={footerIcon} alt="" />}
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
