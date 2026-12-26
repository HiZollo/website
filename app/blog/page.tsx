import type { Metadata } from 'next';
import Link from 'next/link';
import { readdirSync, readFileSync } from 'fs';
import style from '@/styles/Blog.module.css';
import cardStyles from '@/styles/Cards.module.css';

export const metadata: Metadata = {
  title: '開發日誌',
  description: 'HiZollo 開發人員所撰寫的開發日誌，可能是最新開發進度、HiZollo 的小秘密、技術名詞解說，或是日常發牢騷',
};

export default function BlogPage() {
  const blogs = readdirSync(`${process.cwd()}/public/blog`).filter((file) => file.endsWith('.md'));
  const blogList = blogs
    .map((blog) => [blog, readFileSync(`${process.cwd()}/public/blog/${blog}`, 'utf-8')] as const)
    .sort(([a], [b]) => (a > b ? -1 : 1));

  return (
    <>
      <h1>開發日誌</h1>
      這裡是 HiZollo 的開發日誌，當開發者很閒時可能就會寫一篇丟在這裡。不保證更新頻率。
      <div className={style.blogGrid}>
        {blogList.map(([name, data]) => {
          const slug = name.slice(0, -3);
          return (
            <div key={slug} className={`${cardStyles.card} ${style['blog-card']}`} style={{ maxWidth: 330 }}>
              <div className={cardStyles.cardHeader} style={{ paddingLeft: 24 }}>
                <Link href={`/blog/${slug}`} style={{ fontSize: '1.25rem', fontWeight: 500 }}>
                  {data.split('\n')[0].slice(1)}
                </Link>
              </div>
              <div className={cardStyles.cardContent}>
                {data.length > 50 ? `${data.substring(0, 50)}...` : data}
                <Link href={`/blog/${slug}`} style={{ whiteSpace: 'nowrap' }}>
                  （繼續閱讀）
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
