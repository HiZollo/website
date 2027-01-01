import { useState, useSyncExternalStore } from 'react';

const HASH = '#code=';

function subscribeHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function readHash(): string | null {
  if (!location.hash.startsWith(HASH)) return null;
  try {
    return decodeURIComponent(location.hash.slice(HASH.length));
  } catch {
    return null;
  }
}

// The code of a playground, which starts from the one in the URL and can be saved back to it
export function useLinkedCode(fallback: string) {
  const linked = useSyncExternalStore(subscribeHash, readHash, () => null);
  // An edit belongs to the link it started from, so opening another link replaces it
  const [draft, setDraft] = useState<{ linked: string | null; code: string }>();
  const opened = linked ?? fallback;
  const code = draft && draft.linked === linked ? draft.code : opened;

  return {
    opened,
    code,
    setCode: (next: string) => setDraft({ linked, code: next }),
    save: () => history.replaceState(null, '', HASH + encodeURIComponent(code)),
  };
}
