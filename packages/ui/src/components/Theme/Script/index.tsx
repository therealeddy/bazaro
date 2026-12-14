export function applySavedTheme(storageKey: string) {
  if (localStorage.getItem(storageKey) === 'light') {
    document.documentElement.dataset.theme = 'light';
  }
}

export function ThemeScript({ storageKey }: { storageKey: string }) {
  const script = `try { (${applySavedTheme.toString()})(${JSON.stringify(storageKey)}) } catch {}`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
