import { HTMLAttributes } from 'react';

export type AvatarType = 'Photo' | 'Text';
export type AvatarSize = 'lg' | 'md' | 'sm';

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  text?: string;
  imageSrc?: string;
  type: AvatarType;
  size: AvatarSize;
}

