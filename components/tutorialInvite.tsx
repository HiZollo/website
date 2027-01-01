import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { DiscordButton, DiscordSelect } from '@/components/discord';
import { DiscordMessageWrapper } from '@/components/discordMessageWrapper';
import acAvatar from '@/public/avatars/ac.png';
import hizolloAvatar from '@/public/avatars/hizollo.png';
import styles from '@/styles/TutorialInvite.module.css';

const PERMISSION_NAMES: Record<number, string> = {
  4: '管理頻道', 6: '新增反應', 10: '讀取訊息', 11: '發送訊息', 13: '管理訊息', 14: '嵌入連結', 15: '附加檔案',
  16: '讀取訊息歷史', 18: '使用外部表情符號', 20: '連接', 21: '說話', 22: '將成員靜音', 24: '移動成員',
  28: '管理身分組', 29: '管理 Webhook',
};

function invitePermissions() {
  const flags = BigInt(new URL(process.env.inviteUrl ?? '').searchParams.get('permissions') ?? 0);
  return [...flags.toString(2)].reverse().flatMap((on, bit) => {
    if (on === '0') return [];
    if (!PERMISSION_NAMES[bit]) throw new Error(`Add a name for permission bit ${bit} to PERMISSION_NAMES`);
    return PERMISSION_NAMES[bit];
  });
}

function Icon({ className, path }: { className: string; path: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const CHECK = 'M6 12.5l4 4 8-9';
const CROSS = 'M7.5 7.5l9 9m0-9l-9 9';

function Dialog({ label, actions, children }: { label: string; actions: ReactNode; children: ReactNode }) {
  return (
    <DiscordMessageWrapper>
      <div className={styles.dialog} role="group" aria-label={label}>
        <div className={styles.body}>{children}</div>
        <div className={styles.actions}>{actions}</div>
      </div>
    </DiscordMessageWrapper>
  );
}

export function InviteServerDialog() {
  return (
    <Dialog
      label="HiZollo 的邀請畫面"
      actions={<><DiscordButton type="secondary">取消</DiscordButton><DiscordButton disabled>繼續</DiscordButton></>}
    >
      <div className={styles.avatars}>
        <Image src={hizolloAvatar} alt="" width={72} height={72} />
        <span>•••</span>
        <Image src={acAvatar} alt="" width={72} height={72} />
      </div>
      <div className={styles.title}>
        <strong>Junior HiZollo</strong>
        <div>想要存取您的帳號</div>
        <small>以 <b>AC0xRPFS001</b> 登入　<span className={styles.link}>不是本人？</span></small>
      </div>
      <div className={styles.section}>
        <div className={styles.label}>這樣將允許 Junior HiZollo 的開發者來：</div>
        <div><Icon className={styles.yes} path={CHECK} />在伺服器中建立斜線指令</div>
        <div><Icon className={styles.no} path={CROSS} />唸個床邊故事給您聽</div>
      </div>
      <div className={styles.section}>
        <div className={styles.label}>新增至伺服器：</div>
        <DiscordSelect>選擇伺服器</DiscordSelect>
        <small>您必須擁有此伺服器上的<b>管理伺服器</b>權限才能執行此動作。</small>
      </div>
    </Dialog>
  );
}

export function InvitePermissionsDialog() {
  return (
    <Dialog
      label="選擇權限與授權按鈕"
      actions={<><DiscordButton type="secondary">返回</DiscordButton><DiscordButton>授權</DiscordButton></>}
    >
      <div className={styles.permissions}>
        {invitePermissions().map((permission) => (
          <div key={permission}><Icon className={styles.checkbox} path={CHECK} />{permission}</div>
        ))}
      </div>
      <div className={styles.section}>
        <small>開發者的<Link href="/tos" className={styles.link}>隱私權政策</Link>和<Link href="/tos" className={styles.link}>服務條款</Link>適用於此應用程式。</small>
        <small>此應用程式<b>不能</b>以您的身分讀取或傳送訊息。</small>
      </div>
    </Dialog>
  );
}
