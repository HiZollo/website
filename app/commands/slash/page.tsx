import type { Metadata } from 'next';
import { SlashCommandList } from '@/components/commandInfo';

export const metadata: Metadata = {
  title: '斜線指令列表',
  description: '這是 HiZollo 的斜線指令列表，你可以在這裡找到 HiZollo 全部的斜線指令名稱以及說明',
};

export default function SlashCommands() {
  return <SlashCommandList />;
}
