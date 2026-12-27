import { Fragment } from 'react';
import Image from 'next/image';
import styles from '@/styles/Cards.module.css';

interface DevProfileCardProps {
  avatar: string;
  name: string;
  nicknames: string;
  content: string;
  team: number;
}

function DevProfileCard({ avatar, name, nicknames, content, team }: DevProfileCardProps) {
  const badges = [
    (team & 1) === 1 && <Lead key="lead" />,
    (team & 2) === 2 && <Code key="code" />,
    (team & 4) === 4 && <Copy key="copy" />,
    (team & 8) === 8 && <Web key="web" />,
    (team & 16) === 16 && <Art key="art" />,
  ].filter(Boolean);

  return (
    <div className={`${styles.card} ${styles.cardHover} ${styles.devCard}`}>
      <Image className={styles.cardMedia} src={avatar} width={512} height={512} alt={name} />
      <div className={styles.cardContent}>
        <div className={styles.cardTitle}>{name}</div>
        <div className={styles.cardSubtitle}>{nicknames}</div>
        <div className={styles.cardBody}>{content}</div>
        <div className={styles.cardMeta}>
          所屬團隊：
          {badges.map((badge, i) => (
            <Fragment key={i}>
              {i > 0 && '、'}
              {badge}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

function Lead({ text = '專案領導團隊' }) {
  return <span style={{ color: 'rgb(101, 124, 137)', whiteSpace: 'nowrap' }}>{text}</span>;
}
function Code({ text = '程式團隊' }) {
  return <span style={{ color: 'rgb(46, 204, 113)', whiteSpace: 'nowrap' }}>{text}</span>;
}
function Copy({ text = '文案團隊' }) {
  return <span style={{ color: 'rgb(230, 126, 34)', whiteSpace: 'nowrap' }}>{text}</span>;
}
function Art({ text = '美術團隊' }) {
  return <span style={{ color: 'rgb(233, 30, 99)', whiteSpace: 'nowrap' }}>{text}</span>;
}
function Web({ text = '網管團隊' }) {
  return <span style={{ color: 'rgb(52, 152, 219)', whiteSpace: 'nowrap' }}>{text}</span>;
}

export { DevProfileCard, Lead, Code, Copy, Art, Web };
