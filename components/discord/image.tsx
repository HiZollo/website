'use client';

import { useDiscordOptions } from './context';
import type { DiscordImageProps } from './context';

export function DiscordImage(props: DiscordImageProps) {
  const { renderImage } = useDiscordOptions();
  if (renderImage) return renderImage(props);
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={props.alt} />;
}
