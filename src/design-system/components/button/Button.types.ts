import { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonState = 'default' | 'hover' | 'pressed' | 'disabled';
export type ButtonType = 'accent' | 'outline';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  state?: ButtonState;
  type?: ButtonType;
  hasLabel?: boolean;
  label?: string;
  hasIconLeft?: boolean;
  iconLeft?: ReactNode;
  hasIconRight?: boolean;
  iconRight?: ReactNode;
}

