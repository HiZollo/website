'use client';

import { createContext, type CSSProperties, useContext, type ReactNode } from 'react';

export interface DiscordProfile {
  author: string;
  avatar: string;
  roleColor?: string;
  bot?: boolean;
}

export interface DiscordImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  title?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  style?: CSSProperties;
}

export type DiscordImageRenderer = (props: DiscordImageProps) => ReactNode;

export type DiscordRole = string | { name: string; color?: string };

export interface DiscordOptions {
  profiles?: Record<string, DiscordProfile>;
  roles?: Record<string, DiscordRole>;
  channels?: Record<string, string>;
  users?: Record<string, string>;
  timeZone?: string;
  renderImage?: DiscordImageRenderer;
}

const DiscordOptionsContext = createContext<DiscordOptions>({});

export function DiscordOptionsProvider({ value, children }: { value: DiscordOptions; children: ReactNode }) {
  return <DiscordOptionsContext.Provider value={value}>{children}</DiscordOptionsContext.Provider>;
}

export function useDiscordOptions(): DiscordOptions {
  return useContext(DiscordOptionsContext);
}
