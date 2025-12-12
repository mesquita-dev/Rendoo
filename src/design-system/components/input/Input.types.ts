import { ReactNode, InputHTMLAttributes } from 'react';

export type InputStatus = 'default' | 'error' | 'disabled';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  status?: InputStatus;
  label?: string;
  hasLabel?: boolean;
  iconLeft?: ReactNode;
  hasIcon?: boolean;
  supportingText?: string;
  hasSupportingText?: boolean;
}

