import { InputProps } from './Input.types';
import './Input.styles.css';

const Input = ({
  status = 'default',
  label = '',
  hasLabel = false,
  iconLeft,
  hasIcon = false,
  supportingText = '',
  hasSupportingText = false,
  disabled = false,
  className,
  ...props
}: InputProps) => {
  const finalStatus = disabled ? 'disabled' : status;

  return (
    <div className="input-wrapper">
      <label
        className="input-label"
        data-hidden={!hasLabel}
      >
        {label}
      </label>
      <div className="input-container">
        <div
          className="input-icon-left"
          data-hidden={!hasIcon}
        >
          {iconLeft}
        </div>
        <input
          className={`input ${className || ''}`}
          data-status={finalStatus}
          disabled={disabled}
          {...props}
        />
      </div>
      <span
        className="input-supporting-text"
        data-hidden={!hasSupportingText}
        data-status={finalStatus}
      >
        {supportingText}
      </span>
    </div>
  );
};

export default Input;

