'use client';

import { useDiscordOptions } from './context';
import type { DiscordImageProps } from './context';

export function DiscordImage(props: DiscordImageProps) {
  const { imageComponent: Component = 'img' } = useDiscordOptions();
  return <Component {...props} />;
}
