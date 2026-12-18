import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

/** Original open-door stroke mark used in the wordmark. */
export function DoorMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true" className={className}>
      <path d="M11 8h13v24H11z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M24 10l6-2v20l-6-2" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" opacity="0.75" />
      <circle cx="21" cy="21" r="1.4" fill="currentColor" />
    </svg>
  );
}

/** Section reveal: y 18 + opacity over 480ms, 60ms sibling stagger. */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className = '',
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'section';
}) {
  const reduce = useReducedMotion();
  const Tag = as === 'section' ? motion.section : motion.div;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}
