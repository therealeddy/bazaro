export const themes = ['light', 'dark'] as const;

export type Theme = (typeof themes)[number];

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

export function setTheme(theme: Theme, storageKey?: string) {
  const root = document.documentElement;

  if (theme === 'light') root.dataset.theme = 'light';
  else delete root.dataset.theme;

  if (storageKey) localStorage.setItem(storageKey, theme);
}

export function loadSavedTheme(storageKey: string) {
  if (localStorage.getItem(storageKey) === 'light') {
    document.documentElement.dataset.theme = 'light';
  }
}

export function ThemeScript({ storageKey }: { storageKey: string }) {
  const script = `try { (${loadSavedTheme.toString()})(${JSON.stringify(storageKey)}) } catch {}`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
