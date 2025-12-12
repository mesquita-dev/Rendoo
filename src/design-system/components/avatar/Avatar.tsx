import { cn } from '@/lib/utils';
import { AvatarProps } from './Avatar.types';
import './Avatar.styles.css';

const Avatar = ({
  text = '',
  imageSrc = '',
  type,
  size,
  className,
  ...props
}: AvatarProps) => (
  <div
    className={cn('avatar', className)}
    data-type={type}
    data-size={size}
    {...props}
  >
    {type === 'Photo' && imageSrc && <img src={imageSrc} alt="" />}
    {type === 'Text' && text && <span>{text}</span>}
  </div>
);

export default Avatar;

