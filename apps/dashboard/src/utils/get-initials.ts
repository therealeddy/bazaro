export function getInitials(name: string) {
  const words = name.trim().split(/\s+/);
  const firstAndLastWords = [...words.slice(0, 1), ...words.slice(1).slice(-1)];

  return firstAndLastWords
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase();
}
