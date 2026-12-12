'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import type { PointerEvent, ReactNode } from 'react';
import { tiltFromPointer } from '@/lib/motion';

type Props = {
  children: ReactNode;
  tilt?: boolean;
  className?: string;
  as?: 'div' | 'article' | 'li';
};

/** Raised card on the desk. With `tilt`, it leans toward the pointer (max 8°). */
export function DeskCard({ children, tilt = false, className = '', as = 'div' }: Props) {
  const reduced = useReducedMotion() ?? false;
  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const Tag = motion[as];

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (!tilt || e.pointerType !== 'mouse') return;
    const t = tiltFromPointer(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect(), 8, reduced);
    rx.set(t.rotateX);
    ry.set(t.rotateY);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Tag
      onPointerMove={tilt ? onMove : undefined}
      onPointerLeave={tilt ? onLeave : undefined}
      style={tilt ? { rotateX: rx, rotateY: ry, transformPerspective: 900 } : undefined}
      className={`rounded-2xl border border-hairline bg-card shadow-[0_1px_0_rgba(255,255,255,0.04)_inset,0_24px_48px_-24px_rgba(0,0,0,0.8)] ${className}`}
    >
      {children}
    </Tag>
  );
}
