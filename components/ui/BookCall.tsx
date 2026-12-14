'use client';

import type { PointerEvent, ReactNode } from 'react';
import ArrowUpRight from './ArrowUpRight';

type Props = {
  href: string;
  size?: 'sm' | 'md' | 'lg';
  external?: boolean;
  className?: string;
  children?: ReactNode;
};

// the hover fill starts where the pointer enters
function fillFrom(e: PointerEvent<HTMLAnchorElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export default function BookCall({ href, size = 'md', external, className, children = 'Book a call' }: Props) {
  return (
    <a
      className={`book book-${size}${className ? ` ${className}` : ''}`}
      href={href}
      onPointerEnter={fillFrom}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span>{children}</span>
      <ArrowUpRight />
    </a>
  );
}
