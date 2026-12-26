import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@/styles/globals.css';
import Layout from '@/components/main';
import logo from '@/public/logo.png';

const defaultTitle = 'Junior HiZollo｜一個完整的 Discord 機器人';
const defaultDescription = 'Junior HiZollo 是個功能完整的 Discord 機器人，可以為你管理身份組、增加伺服器樂趣等。還不快邀請他進入你的伺服器！';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#94B4FA',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://hizollo.ddns.net'),
  title: {
    default: defaultTitle,
    template: 'Junior HiZollo｜%s',
  },
  description: defaultDescription,
  authors: [{ name: 'HiZollo Dev Team' }],
  keywords: ['Junior', 'HiZollo', 'Discord', '機器人', '聊天', '音樂', '管理', '娛樂'],
  alternates: { canonical: '/' },
  openGraph: {
    siteName: 'HiZollo 官方網站',
    title: defaultTitle,
    description: defaultDescription,
    type: 'website',
    url: 'https://hizollo.ddns.net',
    locale: 'zh_TW',
    images: [{ url: logo.src, width: 400, height: 400, type: 'image/png' }],
  },
  twitter: {
    card: 'summary',
    title: defaultTitle,
    description: defaultDescription,
    images: [logo.src],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
