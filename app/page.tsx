import Link from 'next/link';
import style from '@/styles/Mainpage.module.css';
import cardStyles from '@/styles/Cards.module.css';
import { HiddenCommandMessages } from '@/components/mainpageDiscordMessages/hiddenCommand';
import { FunctionsTabs, RatesCarousel, type ReviewStruct } from '@/components/homeSections';
import { sendDiscordAPIRequest } from '@/utils/discord/sendRequest';
import { resolveDiscordAvatarURL } from '@/utils/discord/resolveAvatarURL';
import ratecardReview from '@/data/ratecard.json';

export const revalidate = 60;

async function getReviews(): Promise<ReviewStruct[]> {
  if (!process.env.TOKEN) return [];
  try {
    const userData = (
      await Promise.all(
        ratecardReview.data.map((user) =>
          sendDiscordAPIRequest({
            path: `/api/v10/users/${user.userId}`,
            token: process.env.TOKEN!,
          })
        )
      )
    ).map((v) => JSON.parse(v));

    return userData.map((user, index) => ({
      avatar: resolveDiscordAvatarURL(user),
      name: user.username ?? null,
      rate: ratecardReview.data[index].rate ?? null,
      content: ratecardReview.data[index].content ?? null,
    }));
  } catch (err) {
    console.error('Cannot fetch review users:', err);
    return [];
  }
}

export default async function Home() {
  const ratecardInfo = await getReviews();

  return (
    <>
      <div id={style.mainBlock}>
        <div id={style['mainBlock-div-1']}>Junior HiZollo</div>
        <div id={style['mainBlock-div-2']}>功能完整的 Discord 機器人</div>
        <div style={{ display: 'flex', gap: 35 }}>
          <Link href="/invite" className={cardStyles.primaryButton}>邀請回家</Link>
          <Link href="/tutorials" className={cardStyles.primaryButton}>使用教學</Link>
        </div>
      </div>

      <hr className={cardStyles.divider} />
      <FunctionsTabs />
      <hr className={cardStyles.divider} style={{ marginBottom: 40 }} />

      <div className={style.splitRow}>
        <div className={style.block} style={{ flexDirection: 'column' }}>
          <div className={style['block-div-1']}>許多有趣彩蛋</div>
          <div className={style['block-div-2']}>等待你來發掘</div>
        </div>
        <div>
          <HiddenCommandMessages />
        </div>
      </div>

      <hr className={cardStyles.divider} style={{ marginTop: 80 }} />
      <RatesCarousel data={ratecardInfo} />
      <hr className={cardStyles.divider} style={{ margin: '80px 0' }} />

      <div className={`${style.splitRow} ${style.splitRowReverseMobile}`}>
        <div className={`${style.block} ${style.inviteButtons}`}>
          <Link href="/invite" className={cardStyles.primaryButton}>邀請 HiZollo</Link>
          <Link href="/server" className={cardStyles.primaryButton}>官方伺服器</Link>
        </div>
        <div className={style.block} style={{ flexDirection: 'column' }}>
          <div className={style['block-div-1']}>心動不如趕快行動</div>
          <div className={style['block-div-2']}>點擊按鈕加入我們</div>
        </div>
      </div>
    </>
  );
}
