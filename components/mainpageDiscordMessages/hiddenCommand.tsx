'use client';

import { useEffect, useState } from 'react';
import { DiscordMessageWrapper } from '@/components/discordMessageWrapper';
import { DiscordMessage } from '@/components/discord';

export function HiddenCommandMessages() {
  const [dots, setDots] = useState('.......');

  useEffect(() => {
    if (~~(Math.random() * 1000) < 6) setDots('。。。。。。。');
  }, []);

  return (
    <DiscordMessageWrapper>
      <DiscordMessage profile="zollo">
        ...
      </DiscordMessage>
      <DiscordMessage profile="hizollo">
        {dots}
      </DiscordMessage>
      <DiscordMessage profile="zollo">
        吵死了 HiZollo
      </DiscordMessage>
      <DiscordMessage profile="hizollo">
        QAQ
      </DiscordMessage>
    </DiscordMessageWrapper>
  );
}
