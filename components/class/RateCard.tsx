import styles from '@/styles/Cards.module.css';
import Image from 'next/image';

function Stars({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  return (
    <span className={styles.stars} role="img" aria-label={`評分 ${value} / 5`} style={{ position: 'relative' }}>
      <span className={styles.starEmpty} aria-hidden="true">★★★★★</span>
      <span
        className={styles.starFull}
        aria-hidden="true"
        style={{ position: 'absolute', left: 0, top: 0, overflow: 'hidden', width: `${pct}%`, whiteSpace: 'nowrap' }}
      >
        ★★★★★
      </span>
    </span>
  );
}

class RateCard {
  private avatar: string = '';
  private name: string = '';
  private comment: string = '';
  private rates: number = -1;
  private id: number = 0;
  private static id: number = 0;
  constructor() { this.id = RateCard.id++; }
  public setAvatar(avatar: string): RateCard {
    this.avatar = avatar;
    return this;
  }
  public setName(name: string): RateCard {
    this.name = name;
    return this;
  }
  public setComment(comment: string): RateCard {
    this.comment = comment;
    return this;
  }
  public setRates(rates: number): RateCard {
    this.rates = rates;
    return this;
  }
  public toJsx(key?: string) {
    return (
      <div className={styles.card} style={{ width: 345, maxWidth: '100%', flexShrink: 0 }} key={key ?? `${this.name}-rates-${this.id}`}>
        <div className={styles.cardHeader}>
          <Image className={styles.avatar} src={this.avatar} width={512} height={512} alt={this.name ?? '未知使用者'} />
          <span>{this.name}</span>
        </div>
        <div className={styles.cardContent}>
          <Stars value={this.rates} />
          <p style={{ margin: '6px 0 0' }}>{this.comment}</p>
        </div>
      </div>
    );
  }
}

export { RateCard };
