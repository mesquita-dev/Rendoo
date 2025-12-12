import { cn } from '@/lib/utils';
import { ButtonProps } from './Button.types';
import './Button.styles.css';

const Button = ({
  state = 'default',
  type = 'accent',
  hasLabel = false,
  label = '',
  hasIconLeft = false,
  iconLeft,
  hasIconRight = false,
  iconRight,
  onClick,
  disabled = false,
  className,
  ...props
}: ButtonProps) => {
  const finalState = disabled ? 'disabled' : state;

  return (
    <button
      className={cn('button', className)}
      data-state={finalState}
      data-type={type}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {hasIconLeft && iconLeft && (
        <span className="button-icon" data-position="left">
          {iconLeft}
        </span>
      )}
      {hasLabel && label && <span className="button-label">{label}</span>}
      {hasIconRight && iconRight && (
        <span className="button-icon" data-position="right">
          {iconRight}
        </span>
      )}
    </button>
  );
};

export default Button;

