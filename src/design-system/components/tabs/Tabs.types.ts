export interface TabItem {
  id: string;
  label: string;
}

export interface TabsProps {
  items: TabItem[];
  activeTabId?: string;
  onTabChange?: (tabId: string) => void;
}
