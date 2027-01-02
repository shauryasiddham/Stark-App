/** The Android side. In a plain browser these fall back to something sensible. */
interface Bridge {
  load(): string;
  save(json: string): void;
  plan(json: string): void;
  haptic(kind: string): void;
  copy(text: string): void;
  claude(url: string, dark: boolean): void;
  bars(dark: boolean, color: string): void;
  alerts(): string;
  askAlerts(): void;
  share(name: string, text: string): void;
  night(): boolean;
  version(): string;
}
const n = (window as unknown as { StarkNative?: Bridge }).StarkNative;
const KEY = 'stark';

/** Your private tutor page in Claude. Only you can open it. */
export const TUTOR = 'https://claude.ai/artifact/2Te2svCfLxhpbacNTN3VTC';

export const native = {
  there: !!n,
  load: () => { try { return n ? n.load() : localStorage.getItem(KEY) ?? ''; } catch { return ''; } },
  save: (s: string) => { try { if (n) n.save(s); else localStorage.setItem(KEY, s); } catch { /* storage is full or blocked */ } },
  plan: (p: object) => n?.plan(JSON.stringify(p)),
  haptic: (k: 'tick' | 'good' | 'bad') => n?.haptic(k),
  copy: (t: string) => (n ? n.copy(t) : void navigator.clipboard?.writeText(t).catch(() => {})),
  claude: (hash: string, dark: boolean) => (n ? n.claude(`${TUTOR}#${hash}`, dark) : void window.open(`${TUTOR}#${hash}`, '_blank')),
  bars: (dark: boolean, color: string) => n?.bars(dark, color),
  alerts: () => (n?.alerts() ?? 'on') as 'on' | 'blocked',
  askAlerts: () => n?.askAlerts(),
  share: (name: string, text: string) => {
    if (n) return n.share(name, text);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    a.download = name;
    a.click();
  },
  night: () => n?.night() ?? matchMedia('(prefers-color-scheme: dark)').matches,
  version: () => n?.version() ?? 'web',
};
