import type { Metadata } from 'next';
import { readdirSync, readFileSync } from 'fs';
import ReactMarkdown from 'react-markdown';

export const dynamicParams = false;

export function generateStaticParams() {
  return readdirSync(`${process.cwd()}/public/blog`)
    .filter((file) => file.endsWith('.md'))
    .map((blog) => ({ name: blog.slice(0, -3) }));
}

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  const { name } = await params;
  const content = readFileSync(`${process.cwd()}/public/blog/${name}.md`, 'utf-8');
  const title = content.split('\n')[0].slice(1).trim();
  return {
    title: `開發日誌：${title}`,
    description: 'HiZollo 開發人員所撰寫的開發日誌，可能是最新開發進度、HiZollo 的小秘密、技術名詞解說，或是日常發牢騷',
  };
}

export default async function BlogContent({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const content = readFileSync(`${process.cwd()}/public/blog/${name}.md`, 'utf-8');

  return <ReactMarkdown>{content}</ReactMarkdown>;
}
