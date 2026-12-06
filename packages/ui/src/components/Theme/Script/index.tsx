export function ThemeScript({ storageKey }: { storageKey: string }) {
  const applySavedTheme = `try {
    if (localStorage.getItem(${JSON.stringify(storageKey)}) === 'light') {
      document.documentElement.dataset.theme = 'light';
    }
  } catch {}`;

  return <script dangerouslySetInnerHTML={{ __html: applySavedTheme }} />;
}
