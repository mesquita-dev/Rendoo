import { InventorySummaryProps } from './InventorySummary.types';
import './InventorySummary.styles.css';

const defaultMetrics = [
  { label: 'Produtos no estoque', value: '1500' },
  { label: 'Próximos do vencimento', value: '3' },
  { label: 'Quantidade total disponível', value: '150.000 L' },
  { label: 'Safra mais produtiva', value: '2024' },
];

const InventorySummary = ({ metrics = defaultMetrics }: InventorySummaryProps) => {
  return (
    <div className="inventory-summary">
      {metrics.map((metric, index) => (
        <div key={index} className="inventory-metric">
          <span className="inventory-label">{metric.label}</span>
          <span className="inventory-value">{metric.value}</span>
        </div>
      ))}
    </div>
  );
};

export default InventorySummary;
