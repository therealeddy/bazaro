export const tones = {
  primary: { text: 'text-primary', badge: 'bg-primary/15 text-primary' },
  info: { text: 'text-info', badge: 'bg-info/15 text-info' },
  success: { text: 'text-success', badge: 'bg-success/15 text-success' },
  warning: { text: 'text-warning', badge: 'bg-warning/15 text-warning' },
  danger: { text: 'text-danger', badge: 'bg-danger/15 text-danger' },
} as const;

export type Tone = keyof typeof tones;
