export type ExamplePart = string | { mention: string };

export interface ExampleChoice {
  name: string;
  value: string | number;
}
export type OptionTypeName =
  | 'unknown'
  | 'subcommand'
  | 'subcommand-group'
  | 'string'
  | 'emoji'
  | 'integer'
  | 'boolean'
  | 'user'
  | 'member'
  | 'channel'
  | 'role'
  | 'mentionable'
  | 'number'
  | 'attachment';

export interface CommandOptionEntry {
  name: string;
  description: string;
  type: OptionTypeName;
  required: boolean;
  repeat?: boolean;
  choices?: ExampleChoice[];
  minValue?: number;
  maxValue?: number;
}

// Curated overrides for commands where generic type inference isn't meaningful enough.
export const COMMAND_EXAMPLE_OVERRIDES: Record<string, ExamplePart[][]> = {
  help: [[''], ['announcement']],
  calc: [['1+1'], ['(9-1)/2']],
  vote: [['\`晚餐要吃什麼\` \`雞排\` \`牛排\` \`垃圾\`']],
  '8ball': [['Am I smart?']],
  'diep tank': [['Twin']],
  'music play': [['Hanon x Kotoha']],
  'osu best': [['chocomint']],
  'osu user': [['AC0xRPFS001']],
  zeller: [['2026 7 6']],
};

const userList = [
  { mention: 'Zollo757347' },
  { mention: 'AC0xRPFS001' },
  { mention: 'Ling' },
  { mention: 'Koisi' },
  { mention: 'Aya' },
  { mention: 'Rick Astley' },
  { mention: 'Radamapa' },
  { mention: 'sana' },
  { mention: 'HiZollo' }
]

const POOLS: Partial<Record<OptionTypeName, ExamplePart[]>> = {
  member: userList,
  user: userList,
  role: ['成員', '伺服器通知', '玩家'],
  emoji: ['🤔', '🔥', '✨', '🎉'],
  boolean: ['true', 'false'],
  integer: ['3', '5', '10', '42', '114', '514'],
  number: ['1.5', '5', '10', '3.1416', '2.71828', '0.1234'],
};

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickFromArray(pool: ExamplePart[], seed: string, offset = 0, excluded: ExamplePart[] = []): ExamplePart | null {
  if (!pool.length) return null;

  const available = pool.filter((item) => !excluded.some((used) => JSON.stringify(used) === JSON.stringify(item)));
  if (!available.length) return null;
  return available[(hashString(seed) + offset) % available.length];
}

function pickNumber(opt: CommandOptionEntry, seed: string, offset = 0): number {
  const min = opt.minValue ?? 1;
  const max = opt.maxValue ?? 100;

  const hash = hashString(`${min}:${max}:${seed}:${offset}`);
  const ratio = hash / 0xffffffff;

  const value = min + ratio * (max - min);

  if (opt.type === 'integer') return Math.round(value);

  return Number(value.toFixed(2));
}

function pickChoice(choices: ExampleChoice[], seed: string, offset = 0): ExamplePart {
  const index = (hashString(seed) + offset) % choices.length;
  return String(choices[index].value);
}

function pickFromPool(type: OptionTypeName, seed: string, offset = 0, excluded: ExamplePart[] = []): ExamplePart | null {
  const pool = POOLS[type];
  return pool ? pickFromArray(pool, seed, offset, excluded) : null;
}

function pickExample(opt: CommandOptionEntry, seed: string, offset = 0, excluded: ExamplePart[] = []): ExamplePart {
  if (opt.choices?.length) {
    return pickChoice(opt.choices, seed, offset);
  }

  if (opt.type === 'integer' || opt.type === 'number') {
    return String(pickNumber(opt, seed, offset));
  }

  return pickFromPool(opt.type, seed, offset, excluded) ?? opt.name.replace(/%i/g, String(offset + 1))
}


function joinParts(items: ExamplePart[]): ExamplePart[] {
  const out: ExamplePart[] = [];
  items.forEach((item, i) => {
    if (i > 0) out.push(' ');
    out.push(item);
  });
  return out;
}

export function getCommandExamples(fullName: string, options?: CommandOptionEntry[]): ExamplePart[][] {
  if (fullName in COMMAND_EXAMPLE_OVERRIDES) return COMMAND_EXAMPLE_OVERRIDES[fullName];
  if (!options?.length) return [];

  const required = options.filter((o) => o.required);
  const optional = options.filter((o) => !o.required);

  const sampleArgs = (list: CommandOptionEntry[], exampleIndex = 0): ExamplePart[] => {
    const selected: ExamplePart[] = [];

    list.forEach((opt, i) => {
      const seed = `${fullName}:${opt.name}:${opt.type}:#${exampleIndex}`;

      const count = opt.repeat ? 2 : 1;

      for (let j = 0; j < count; j++) {
        const value = pickExample(opt, seed, j, selected);
        selected.push(value);
      }
    });

    return joinParts(selected);
  };

  // All optional: show empty and fully populated examples.
  if (!required.length) return [[''], sampleArgs(optional, 1)];

  // All required: show the minimum valid invocation.
  if (!optional.length) return [sampleArgs(required, 0)];

  // Mixed: show minimum valid and fully populated invocations.
  return [sampleArgs(required, 0), sampleArgs(options, 1)];
}
