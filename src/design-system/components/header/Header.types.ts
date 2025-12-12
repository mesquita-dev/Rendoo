import { HTMLAttributes, ReactNode } from 'react';

export interface Tab {
  label: string;
  icon: string | ReactNode;
  route: string;
}

export interface HeaderProps extends HTMLAttributes<HTMLElement> {
  tabs: Tab[];
  activeRoute: string;
  hasNotification?: boolean;
  userName: string;
  userRole: string;
  avatarSrc: string;
  onTabClick?: (route: string) => void;
  onNotificationClick?: () => void;
  onUserClick?: () => void;
  onSignOut?: () => void;
}

