'use client';

import type { ReactNode } from 'react';
import { DiscordMessages, DiscordOptionsProvider } from '@/components/discord';
import Image from 'next/image';

import hizolloAvatar from '@/public/avatars/hizollo.png';
import acAvatar from '@/public/avatars/ac.png';
import zolloAvatar from '@/public/avatars/zollo.png';
import chocomintAvatar from '@/public/avatars/chocomint.png';

const discordOptions = {
  profiles: {
    hizollo: {
      author: 'Junior HiZollo',
      avatar: hizolloAvatar.src,
      roleColor: '#E3D547',
      bot: true,
    },
    ac: {
      author: 'AC0xRPFS001',
      avatar: acAvatar.src,
      roleColor: '#657C89',
    },
    zollo: {
      author: 'Zollo757347',
      avatar: zolloAvatar.src,
      roleColor: '#65C87A',
    },
    chocomint: {
      author: 'chocomint',
      avatar: chocomintAvatar.src,
      roleColor: '#E3F0F7',
    },
  },
};

export function DiscordMessageWrapper({ children }: { children?: ReactNode }) {
  return (
    <DiscordOptionsProvider value={{
      ...discordOptions,
      renderImage: (props) => <Image {...props} />
    }}>
      <DiscordMessages>
        {children}
      </DiscordMessages>
    </DiscordOptionsProvider>
  );
}
