import styles from '@/styles/Playground.module.css';

// Goes at the end of a DiscordMessageWrapper
export function PlaygroundLink({ path, code }: { path: 'hzscript' | 'calc'; code: string }) {
  // Not next/link: with a hash that matches no element, it scrolls past the page header
  return <a className={styles.openLink} href={`/playground/${path}#code=${encodeURIComponent(code)}`}>在測試區開啟 <span aria-hidden>→</span></a>;
}
