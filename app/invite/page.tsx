import type { Metadata } from 'next';
import Redirect from '@/components/redirect';

export const metadata: Metadata = {
  title: '邀請 HiZollo',
  description: '將 HiZollo 邀請至你的伺服器',
};

export default function Invite() {
  return <Redirect url={process.env.inviteUrl ?? ''} />;
}
