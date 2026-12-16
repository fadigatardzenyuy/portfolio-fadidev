import type { ReactNode } from 'react';

type Props = { children: ReactNode; className?: string; as?: 'div' | 'article' | 'li' | 'figure' };

/** White raised card on the paper background. */
export function Card({ children, className = '', as: Tag = 'div' }: Props) {
  return <Tag className={`rounded-[20px] border border-hairline bg-white ${className}`}>{children}</Tag>;
}
