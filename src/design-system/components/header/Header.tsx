import { useState, useRef, useEffect } from 'react';
import { Bell, CaretDown, SignOut } from '@phosphor-icons/react';
import { cn } from '@/lib/utils';
import { Avatar } from '../avatar';
import { HeaderProps } from './Header.types';
import './Header.styles.css';

const Header = ({
  tabs,
  activeRoute,
  hasNotification = false,
  userName,
  userRole,
  avatarSrc,
  onTabClick,
  onNotificationClick,
  onUserClick,
  onSignOut,
  className,
  ...props
}: HeaderProps) => {
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const userDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    };

    if (isUserDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isUserDropdownOpen]);

  const handleUserClick = () => {
    setIsUserDropdownOpen(!isUserDropdownOpen);
    onUserClick?.();
  };

  const handleSignOut = () => {
    setIsUserDropdownOpen(false);
    onSignOut?.();
  };

  return (
    <header className={cn('app-header', className)} {...props}>
      <div className="header-left">
        <div className="logo">Rendoo</div>
        <nav className="nav-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.route}
              className="nav-tab"
              data-active={tab.route === activeRoute}
              onClick={() => onTabClick?.(tab.route)}
            >
              <span className="nav-tab-icon">
                {typeof tab.icon === 'string' ? tab.icon : tab.icon}
              </span>
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="header-actions">
        <button className="notification" onClick={onNotificationClick}>
          <Bell className="notification-icon" weight="regular" />
          {hasNotification && <span className="badge"></span>}
        </button>

        <div className="user-info-wrapper" ref={userDropdownRef}>
          <div className="user-info" onClick={handleUserClick}>
            <Avatar size="md" type="Photo" imageSrc={avatarSrc} />
            <div className="user-content">
              <div className="user-text">
                <p className="user-name">{userName}</p>
                <p className="user-role">{userRole}</p>
              </div>
              <CaretDown className="dropdown-icon" weight="regular" />
            </div>
          </div>
          {isUserDropdownOpen && (
            <div className="user-dropdown-menu">
              <button className="user-dropdown-item" onClick={handleSignOut}>
                <SignOut weight="regular" className="user-dropdown-icon" />
                <span className="body-s">Sair</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

