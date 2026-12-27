import styles from '@/styles/Cards.module.css';
import Image from 'next/image';

interface ContrubutorProfileCardProps {
  name: string;
  nickname: string;
  avatar: string;
}

function ContrubutorProfileCard({ name, nickname, avatar }: ContrubutorProfileCardProps) {
  const showNickname = nickname && nickname !== name;
  return (
    <div className={`${styles.card} ${styles.cardHover} ${styles.contributorCard}`}>
      <Image className={styles.contributorAvatar} src={avatar} width={512} height={512} alt={name} />
      <div className={styles.contributorInfo}>
        <div className={styles.contributorName} title={name}>{name}</div>
        {showNickname && (
          <div className={styles.contributorNickname} title={nickname}>{nickname}</div>
        )}
        <div className={styles.contributorMeta}>
          <ContributorBadge />
        </div>
      </div>
    </div>
  );
}

function ContributorBadge({ text = 'HiZollo 貢獻者' }) {
  return <span style={{ color: 'rgb(120, 79, 146)', whiteSpace: 'nowrap' }}>{text}</span>;
}

export { ContrubutorProfileCard, ContributorBadge };
