export interface BreadcrumbItem {
  label: string;
  route: string;
}

export interface BreadcrumbProps {
  activeRoute: string;
  onNavigate?: (route: string) => void;
}

