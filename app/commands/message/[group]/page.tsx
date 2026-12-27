import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CommandGroupList, getCommandGroups } from '@/components/commandInfo';

export const dynamicParams = false;

export function generateStaticParams() {
  return getCommandGroups().map((g) => ({ group: g.name }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ group: string }>;
}): Promise<Metadata> {
  const { group } = await params;
  const entry = getCommandGroups().find((g) => g.name === group);
  if (!entry) return {};
  return {
    title: `${group} 指令列表`,
    description: `這是 HiZollo 的 ${group} 指令列表，你可以在這裡找到 HiZollo 全部的 ${group} 指令名稱以及相關說明`,
  };
}

export default async function CommandGroupPage({
  params,
}: {
  params: Promise<{ group: string }>;
}) {
  const { group } = await params;
  const entry = getCommandGroups().find((g) => g.name === group);
  if (!entry) notFound();

  return <CommandGroupList group={entry.name} title={`HiZollo 的 ${entry.name} 指令列表`} />;
}
