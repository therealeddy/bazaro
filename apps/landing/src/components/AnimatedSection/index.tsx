'use client';

import { type ComponentProps, useEffect, useRef } from 'react';

export function AnimatedSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry) element.dataset.inView = String(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <section ref={ref} data-in-view="true" {...props} />;
}
