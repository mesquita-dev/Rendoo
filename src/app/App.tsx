import { useState, useMemo } from 'react';
import { House, Archive, UsersThree, ChartBar, Tractor, Calculator } from '@phosphor-icons/react';
import { Header, Breadcrumb, Button, InventorySummary } from '@/design-system';
import StockPage from './pages/StockPage';
import { ALL_STOCK_ITEMS } from './data/stockData';
import './index.css';

const AVATAR_IMAGE_URL = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face';
const USER_NAME = 'Lucas Mesquita';

const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Bom dia';
  if (hour >= 12 && hour < 18) return 'Boa tarde';
  return 'Boa noite';
};

const getFirstName = (fullName: string): string => {
  return fullName.split(' ')[0] || fullName;
};

const containerStyle = {
  fontFamily: 'var(--font-family-brand)',
  minHeight: '100vh',
  backgroundColor: 'var(--neutral-background-default)',
};

const contentWrapperStyle = {
  padding: 'var(--padding-lg)',
  width: '100%',
};

const greetingSectionStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 'var(--gap-md)',
  marginBottom: 'var(--gap-lg)',
};

const greetingTextStyle = {
  fontFamily: 'var(--font-family-brand)',
  fontSize: 'var(--font-size-x20)',
  lineHeight: 'var(--line-height-x26)',
  fontWeight: 'var(--font-weight-400)',
  color: 'var(--neutral-text-default)',
};

const modalOverlayStyle = {
  position: 'fixed' as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
};

const modalContentStyle = {
  backgroundColor: 'var(--neutral-surface-default)',
  borderRadius: 'var(--border-radius-md)',
  padding: 'var(--padding-lg)',
  width: '90%',
  maxWidth: '500px',
  minHeight: '300px',
};

function App() {
  const [activeRoute, setActiveRoute] = useState('/pagina-inicial');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const tabs = [
    { label: 'Pagina inicial', icon: <House weight="regular" />, route: '/pagina-inicial' },
    { label: 'Estoque', icon: <Archive weight="regular" />, route: '/estoque' },
    { label: 'Equipe', icon: <UsersThree weight="regular" />, route: '/equipe' },
    { label: 'Relatorios', icon: <ChartBar weight="regular" />, route: '/relatorios' },
    { label: 'Arrendamentos', icon: <Tractor weight="regular" />, route: '/arrendamentos' },
  ];

  const totalStockItems = useMemo(() => ALL_STOCK_ITEMS.length, []);

  const inventoryMetrics = useMemo(() => [
    { label: 'Produtos no estoque', value: totalStockItems.toString() },
    { label: 'Próximos do vencimento', value: '3' },
    { label: 'Quantidade total disponível', value: '150.000 L' },
    { label: 'Safra mais produtiva', value: '2024' },
  ], [totalStockItems]);

  const handleOpenCalculator = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div style={containerStyle}>
      <Header
        tabs={tabs}
        activeRoute={activeRoute}
        hasNotification={true}
        userName={USER_NAME}
        userRole="Desenvolvedor"
        avatarSrc={AVATAR_IMAGE_URL}
        onTabClick={(route) => setActiveRoute(route)}
        onNotificationClick={() => alert('Notificações clicadas!')}
        onUserClick={() => {}}
        onSignOut={() => alert('Sair')}
      />

      <div style={contentWrapperStyle}>
        <Breadcrumb
          activeRoute={activeRoute}
          onNavigate={(route) => setActiveRoute(route)}
        />

        {activeRoute === '/estoque' ? (
          <StockPage />
        ) : (
          <>
            <section style={greetingSectionStyle}>
              <h1 style={greetingTextStyle}>
                {getGreeting()}, {getFirstName(USER_NAME)}
              </h1>
              <Button
                type="accent"
                state="default"
                hasLabel
                label="Calculadora de sacas"
                hasIconLeft
                iconLeft={<Calculator weight="regular" />}
                onClick={handleOpenCalculator}
              />
            </section>

            <InventorySummary metrics={inventoryMetrics} />
          </>
        )}
      </div>

      {isModalOpen && (
        <div style={modalOverlayStyle} onClick={handleCloseModal}>
          <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

