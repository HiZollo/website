import type { Metadata } from 'next';
import type { APIMessage } from 'discord-api-types/v10';
import {
  DiscordMessage,
  DiscordMessages,
  DiscordMarkdown,
  DiscordOptionsProvider,
} from '@/components/discord';
import { DISCORD_CHANNELS, DISCORD_ROLES, DISCORD_USERS } from '@/data/discord';
import { notAvailableMessage } from '@/utils/discord/notavailableMessage';
import { sendDiscordAPIRequest } from '@/utils/discord/sendRequest';

export const metadata: Metadata = {
  title: '最新公告',
  description: '你可以在這裡可以同步看到 HiZollo 官方在支援伺服器中發佈的公告',
};

export const revalidate = 300;

function crossposted(message: APIMessage) {
  return message.flags && message.flags & 1;
}

async function getMessages(): Promise<APIMessage[]> {
  if (!process.env.TOKEN) return [notAvailableMessage];
  try {
    const response = await sendDiscordAPIRequest({
      path: '/api/v10/channels/793146488933842954/messages',
      token: process.env.TOKEN,
    });
    const messages = JSON.parse(response);
    return Array.isArray(messages) ? messages.filter(crossposted).slice(0, 12) : [notAvailableMessage];
  } catch (err) {
    console.error('Cannot fetch discord data due to the following reason:', err);
    return [notAvailableMessage];
  }
}

export default async function Announcements() {
  const messages = await getMessages();

  return (
    <>
      <h1>最近官方公告</h1>
      <DiscordOptionsProvider value={{ roles: DISCORD_ROLES, channels: DISCORD_CHANNELS, users: DISCORD_USERS }}>
        <DiscordMessages>
          {messages.map((message, index) => {
            const messageUsers = Object.fromEntries(message.mentions.map((u) => [u.id, u.username]));
            return (
              <DiscordMessage
                author={message.author.username}
                bot={message.author.bot}
                avatar={
                  message.author.id !== '0'
                    ? `https://cdn.discordapp.com/avatars/${message.author.id}/${message.author.avatar}.webp`
                    : `https://cdn.discordapp.com/embed/avatars/${Number(message.author.discriminator) % 5}.png`
                }
                timestamp={message.timestamp}
                key={message.id ?? index}
              >
                <DiscordMarkdown users={messageUsers}>{message.content}</DiscordMarkdown>
              </DiscordMessage>
            );
          })}
        </DiscordMessages>
      </DiscordOptionsProvider>
    </>
  );
}
