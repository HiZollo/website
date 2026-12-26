import type { Metadata } from 'next';
import Redirect from '@/components/redirect';

export const metadata: Metadata = {
  title: 'DST 頁面',
  description: 'HiZollo 在 DiscordTw 上的介紹頁面，請為我們投下你神聖的一票！',
};

export default function DST() {
  return <Redirect url={process.env.dstUrl ?? ''} />;
}
