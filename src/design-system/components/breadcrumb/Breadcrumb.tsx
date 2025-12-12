import { House, CaretRight } from 'phosphor-react';
import { BreadcrumbProps } from './Breadcrumb.types';
import './Breadcrumb.styles.css';

const routeLabels: Record<string, string> = {
  '/pagina-inicial': 'Pagina inicial',
  '/estoque': 'Estoque',
  '/equipe': 'Equipe',
  '/relatorios': 'Relatorios',
  '/arrendamentos': 'Arrendamentos',
  '/estoque/produtos': 'Produtos',
};

const buildBreadcrumbItems = (activeRoute: string) => {
  if (activeRoute === '/' || activeRoute === '/pagina-inicial') {
    return [];
  }

  const segments = activeRoute.split('/').filter(Boolean);
  const items: { label: string; route: string }[] = [];
  let currentPath = '';

  segments.forEach((segment) => {
    currentPath += `/${segment}`;
    const label = routeLabels[currentPath] || segment;
    items.push({ label, route: currentPath });
  });

  return items;
};

const Breadcrumb = ({ activeRoute, onNavigate }: BreadcrumbProps) => {
  const items = buildBreadcrumbItems(activeRoute);
  const isHomeActive = activeRoute === '/' || activeRoute === '/pagina-inicial';

  return (
    <nav className="breadcrumb">
      <button
        className="breadcrumb-home"
        data-active={isHomeActive}
        onClick={() => onNavigate?.('/pagina-inicial')}
      >
        <House className="breadcrumb-icon" weight="regular" />
      </button>
      {items.length > 0 && (
        <>
          <CaretRight className="breadcrumb-separator" weight="regular" />
          {items.map((item, index) => (
            <div key={item.route} className="breadcrumb-item">
              {index > 0 && <CaretRight className="breadcrumb-separator" weight="regular" />}
              <button
                className="breadcrumb-link"
                data-active={item.route === activeRoute}
                onClick={() => onNavigate?.(item.route)}
              >
                {item.label}
              </button>
            </div>
          ))}
        </>
      )}
    </nav>
  );
};

export default Breadcrumb;

