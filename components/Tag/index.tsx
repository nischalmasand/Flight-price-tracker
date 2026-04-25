import * as React from 'react';

export type TagKind =
  | 'neutral'
  | 'good'
  | 'warn'
  | 'bad'
  | 'primary'
  | 'info'
  | 'inverse';

export type TagProps = {
  kind?: TagKind;
  className?: string;
  children: React.ReactNode;
};

const KIND_CLASS: Record<TagKind, string> = {
  neutral: 'tag-neutral',
  good: 'tag-good',
  warn: 'tag-warn',
  bad: 'tag-bad',
  primary: 'tag-primary',
  info: 'tag-info',
  inverse: 'tag-inverse',
};

export function Tag({ kind = 'neutral', className, children }: TagProps) {
  const base = KIND_CLASS[kind];
  const cls = className ? `${base} ${className}` : base;
  return <span className={cls}>{children}</span>;
}

export default Tag;
