'use client';

import { DiscordMessageWrapper } from '@/components/discordMessageWrapper';
import {
  DiscordMessage,
  DiscordMention,
  DiscordEmbed,
  DiscordButtons,
  DiscordButton,
  DiscordInteraction,
} from '@/components/discord';
import acAvatar from '@/public/avatars/ac.png';

export function SlashFunction() {
  return (
    <DiscordMessageWrapper>
      <DiscordMessage
        profile="hizollo"
        interaction={<DiscordInteraction profile="zollo" command>fact</DiscordInteraction>}
      >
        2001 年 1 月 15 日是維基百科的生日
      </DiscordMessage>
      <DiscordMessage
        profile="hizollo"
        interaction={<DiscordInteraction profile="zollo" command>fact</DiscordInteraction>}
      >
        同一個人在月球上起跳的高度大約是地球上的 6 倍
      </DiscordMessage>
      <DiscordMessage
        profile="hizollo"
        interaction={<DiscordInteraction profile="ac" command>confession</DiscordInteraction>}
      >
        <DiscordEmbed
          authorIcon={acAvatar.src}
          authorName="Love Letter"
          borderColor="#FF69DD"
        >
          <DiscordMention profile="zollo" />，你收到了來自 <DiscordMention profile="ac">AC0xRPFS001</DiscordMention> 的告白<br /><br />請選擇你的回覆……
        </DiscordEmbed>
        <DiscordButtons>
          <DiscordButton type="success">❤️ 接受</DiscordButton>
          <DiscordButton type="danger">❌ 拒絕</DiscordButton>
          <DiscordButton type="secondary">👍 發好人卡</DiscordButton>
        </DiscordButtons>
      </DiscordMessage>
    </DiscordMessageWrapper>
  );
}
