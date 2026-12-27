import type { Metadata } from 'next';
import { MessageCommandList } from '@/components/commandInfo';

export const metadata: Metadata = {
  title: '訊息指令列表',
  description: '這是 HiZollo 的訊息指令列表，你可以在這裡找到 HiZollo 全部的訊息指令名稱以及相關說明',
};

export default function MessageCommands() {
  return <MessageCommandList />;
}
