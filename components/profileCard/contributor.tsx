import styles from '@/styles/Cards.module.css';

interface ContrubutorProfileCardProps {
  name: string;
  nickname: string;
  avatar: string;
}

function ContrubutorProfileCard({ name, nickname, avatar }: ContrubutorProfileCardProps) {
  return (
    <div className={`${styles.card} ${styles.cardHover}`} style={{ maxWidth: 330, minWidth: 230 }}>
      <img className={styles.cardMedia} src={avatar} alt={name} />
      <div className={styles.cardContent}>
        <div className={styles.cardTitle}>{name}</div>
        <div className={styles.cardSubtitle}>{nickname || '\u200b'}</div>
      </div>
      <div className={styles.cardContent}>
        身份：<ContributorBadge />
      </div>
    </div>
  );
}

function ContributorBadge({ text = 'HiZollo 貢獻者' }) {
  return <span style={{ color: 'rgb(120, 79, 146)', whiteSpace: 'nowrap' }}>{text}</span>;
}

export { ContrubutorProfileCard, ContributorBadge };
