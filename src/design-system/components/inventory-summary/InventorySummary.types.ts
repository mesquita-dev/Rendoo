export interface InventoryMetric {
  label: string;
  value: string;
}

export interface InventorySummaryProps {
  metrics?: InventoryMetric[];
}
