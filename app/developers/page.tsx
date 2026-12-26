import type { Metadata } from 'next';
import data from '@/data/devdata.json';
import { sendDiscordAPIRequest } from '@/utils/discord/sendRequest';
import { getFullGuildMemberList } from '@/utils/discord/getFullGuildMemberList';
import { resolveDiscordAvatarURL } from '@/utils/discord/resolveAvatarURL';
import { DevProfileCard } from '@/components/profileCard/dev';
import { ContrubutorProfileCard } from '@/components/profileCard/contributor';

export const metadata: Metadata = {
  title: '開發團隊',
  description: '這裡列出的是 HiZollo 開發團隊的成員，以及一些對 HiZollo 的發展有貢獻的人。',
};

export const revalidate = 600;

interface IdMap {
  [key: string]: string;
}

async function getTeamData() {
  const devs: { name: IdMap; avatar: IdMap } = { name: {}, avatar: {} };
  const contributors: { name: IdMap; avatar: IdMap; nickname: IdMap; ids: string[] } = {
    name: {},
    avatar: {},
    nickname: {},
    ids: [],
  };

  if (!process.env.TOKEN) return { devs, contributors };

  try {
    const info = (
      await Promise.all(
        data.members.map((member) =>
          sendDiscordAPIRequest({
            path: `/api/v10/users/${member.id}`,
            token: process.env.TOKEN!,
          })
        )
      )
    ).map((d) => JSON.parse(d));

    for (let i = 0; i < data.members.length; ++i) {
      const id = data.members[i].id;
      devs.name[id] = info[i].username;
      devs.avatar[id] = resolveDiscordAvatarURL(info[i], { extension: 'png', size: 4096 });
    }

    const memberList = await getFullGuildMemberList('572733182412193792');
    const contributorList = memberList.filter((member) => member.roles.includes('1044239646231642183'));

    for (const member of contributorList) {
      if (!member.user) continue;
      const id = member.user.id;
      contributors.ids.push(id);
      contributors.name[id] = member.user.username;
      contributors.avatar[id] = resolveDiscordAvatarURL(member.user, { extension: 'png', size: 4096 });
      contributors.nickname[id] = member.nick ?? '';
    }
  } catch (err) {
    console.error('Cannot fetch team data:', err);
  }

  return { devs, contributors };
}

export default async function Devs() {
  const { devs, contributors } = await getTeamData();

  return (
    <>
      <h1>HiZollo 開發團隊</h1>
      <p>這裡列出的是 HiZollo 開發團隊的成員。</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 24 }}>
        {data.members.map((member) => (
          <DevProfileCard
            key={member.id}
            avatar={devs.avatar[member.id] ?? ''}
            name={devs.name[member.id] ?? member.nicknames[0] ?? member.id}
            nicknames={member.nicknames.join('、')}
            content={member.bio}
            team={member.team}
          />
        ))}
      </div>

      <h1 style={{ marginTop: 48 }}>HiZollo 貢獻者</h1>
      <div>
        <p>這裡列出的是在 HiZollo 官方伺服器中，有為 HiZollo 做出貢獻的人。</p>
        <p>他們不是開發團隊的人，但他們對 HiZollo 的發展也有著不可忽略的貢獻。</p>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 24 }}>
        {contributors.ids.map((id) => (
          <ContrubutorProfileCard
            key={id}
            avatar={contributors.avatar[id]}
            name={contributors.name[id]}
            nickname={contributors.nickname[id]}
          />
        ))}
      </div>
    </>
  );
}
