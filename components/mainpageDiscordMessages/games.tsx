'use client';

import { DiscordMessageWrapper } from '@/components/discordMessageWrapper';
import {
  DiscordMessage,
  DiscordMention,
  DiscordButtons,
  DiscordButton,
  DiscordInteraction,
  DiscordEmbed,
  DiscordEmbedField,
  DiscordEmbedFields,
} from '@/components/discord';
import hizolloAvatar from '@/public/avatars/hizollo.png';

export function GamesFunction() {
  return (
    <DiscordMessageWrapper>
      <DiscordMessage
        profile="hizollo"
        edited
        interaction={<DiscordInteraction profile="ac" command>tictactoe</DiscordInteraction>}
      >
        <DiscordButtons>
          <DiscordButton disabled />
          <DiscordButton disabled />
          <DiscordButton disabled>❌</DiscordButton>
        </DiscordButtons>
        <DiscordButtons>
          <DiscordButton disabled />
          <DiscordButton disabled>❌</DiscordButton>
          <DiscordButton disabled>⭕️</DiscordButton>
        </DiscordButtons>
        <DiscordButtons>
          <DiscordButton disabled>❌</DiscordButton>
          <DiscordButton disabled>⭕️</DiscordButton>
          <DiscordButton disabled>⭕️</DiscordButton>
        </DiscordButtons>
        <DiscordButtons>
          <DiscordButton type="danger" disabled>停止遊戲</DiscordButton>
        </DiscordButtons>
      </DiscordMessage>
      <DiscordMessage
        profile="hizollo"
        interaction={<DiscordInteraction profile="hizollo" reply edited />}
      >
        恭喜 <DiscordMention profile="zollo" /> 贏得了這場圈圈叉叉！
        <DiscordEmbed
          authorIcon={hizolloAvatar.src}
          authorName="遊戲數據 - 圈圈叉叉"
          borderColor="#000000"
        >
          總花費時間：0:44<br />
          總下棋次數：6
          <DiscordEmbedFields>
            <DiscordEmbedField fieldTitle="AC0xRPFS001" inline>
              花費時間：0:30<br />下棋次數：3
            </DiscordEmbedField>
            <DiscordEmbedField fieldTitle="Zollo757347" inline>
              花費時間：0:14<br />下棋次數：3
            </DiscordEmbedField>
          </DiscordEmbedFields>
        </DiscordEmbed>
      </DiscordMessage>
      <DiscordMessage profile="zollo">
        <DiscordMention profile="ac" /> 你好爛
      </DiscordMessage>
    </DiscordMessageWrapper>
  );
}
