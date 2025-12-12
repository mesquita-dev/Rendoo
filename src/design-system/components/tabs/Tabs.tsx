import { TabsProps } from './Tabs.types';
import './Tabs.styles.css';

const Tabs = ({ items, activeTabId, onTabChange }: TabsProps) => {
  return (
    <div className="tabs">
      {items.map((item) => (
        <button
          key={item.id}
          className="tab"
          data-active={item.id === activeTabId}
          onClick={() => onTabChange?.(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
