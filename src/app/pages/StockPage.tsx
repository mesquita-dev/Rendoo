import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { MagnifyingGlass, PlusCircle, CaretDown, DotsThreeVertical } from '@phosphor-icons/react';
import { Button, Tabs, Input, Pagination } from '@/design-system';
import { ALL_STOCK_ITEMS, StockItem } from '../data/stockData';

const ALL_ITEMS = ALL_STOCK_ITEMS;

const TABS = [
  { id: 'insumos', label: 'Estoque de insumos' },
  { id: 'geral', label: 'Estoque geral da fazenda' },
];

const COLUMNS = [
  { key: 'produto', label: 'Produto', align: 'left' },
  { key: 'tipo', label: 'Tipo', align: 'left' },
  { key: 'quantidade', label: 'Quantidade', align: 'right' },
  { key: 'validade', label: 'Validade', align: 'center' },
  { key: 'lote', label: 'Lote', align: 'left' },
  { key: 'local', label: 'Local', align: 'left' },
  { key: 'ultimoUso', label: 'Último uso', align: 'center' },
] as const;

const StockPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isImportExportOpen, setIsImportExportOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState('insumos');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const importExportRef = useRef<HTMLDivElement>(null);
  const addProductRef = useRef<HTMLDivElement>(null);

  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) {
      return ALL_ITEMS;
    }
    const searchLower = searchTerm.toLowerCase().trim();
    return ALL_ITEMS.filter((item) =>
      item.produto.toLowerCase().includes(searchLower)
    );
  }, [searchTerm]);

  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredItems.slice(startIndex, endIndex);
  }, [currentPage, itemsPerPage, filteredItems]);

  const totalItems = useMemo(() => filteredItems.length, [filteredItems]);
  const totalPages = useMemo(() => Math.ceil(totalItems / itemsPerPage), [totalItems, itemsPerPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (importExportRef.current?.contains(event.target as Node)) return;
    if (addProductRef.current?.contains(event.target as Node)) return;
    setIsImportExportOpen(false);
    setIsAddProductOpen(false);
  }, []);

  useEffect(() => {
    if (!isImportExportOpen && !isAddProductOpen) return;
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isImportExportOpen, isAddProductOpen, handleClickOutside]);

  const handleDropdownAction = useCallback((action: string, setter: () => void) => {
    console.log(action);
    setter();
  }, []);

  const DropdownMenu = ({ items, isOpen, onClose }: { items: string[]; isOpen: boolean; onClose: () => void }) => (
    isOpen ? (
      <div className="absolute top-full left-0 w-full mt-[var(--gap-xs)] bg-[var(--neutral-surface-default)] border border-[var(--border-color-default)] rounded-[var(--border-radius-md)] z-[100] overflow-hidden">
        {items.map((item, idx) => (
          <button
            key={idx}
            className="w-full px-[var(--padding-sm)] py-[var(--padding-sm)] bg-transparent border-none text-left body-s font-[var(--font-weight-300)] text-[var(--neutral-text-default)] font-[var(--font-family-brand)] transition-colors hover:bg-[var(--branding-surface-lightest)] hover:text-[var(--branding-text-dark)] [&:not(:last-child)]:border-b-[var(--border-width-sm)] [&:not(:last-child)]:border-[var(--border-color-default)]"
            onClick={() => handleDropdownAction(item, onClose)}
          >
            {item}
          </button>
        ))}
      </div>
    ) : null
  );

  return (
    <div className="flex flex-col w-full max-w-full box-border">
      <section className="flex justify-between items-center mt-[var(--gap-md)] mb-[var(--gap-lg)] flex-wrap gap-[var(--gap-md)] max-md:flex-col max-md:items-start">
        <h1 className="heading-m m-0 text-[var(--neutral-text-default)]">Estoque</h1>
        <div className="flex gap-[var(--gap-md)] relative max-md:w-full max-md:flex-col">
          <div ref={importExportRef} className="relative">
            <Button
              type="outline"
              state="default"
              hasLabel
              label="Importar/Exportar"
              hasIconRight
              iconRight={<CaretDown weight="regular" />}
              onClick={() => setIsImportExportOpen(!isImportExportOpen)}
            />
            <DropdownMenu items={['Exportar para Excel', 'Importar planilha']} isOpen={isImportExportOpen} onClose={() => setIsImportExportOpen(false)} />
          </div>
          <div ref={addProductRef} className="relative">
            <Button
              type="accent"
              state="default"
              hasLabel
              label="Adicionar produto"
              hasIconRight
              iconRight={<PlusCircle weight="regular" />}
              onClick={() => setIsAddProductOpen(!isAddProductOpen)}
            />
            <DropdownMenu items={['Ler nota fiscal', 'Adicionar manualmente']} isOpen={isAddProductOpen} onClose={() => setIsAddProductOpen(false)} />
          </div>
        </div>
      </section>
      <Tabs items={TABS} activeTabId={activeTabId} onTabChange={setActiveTabId} />
      <div className="w-full mt-[var(--gap-lg)] mb-[var(--gap-lg)]">
        <div className="w-[450px] max-w-full max-[1366px]:w-full max-[1366px]:max-w-[450px]">
          <Input
            status="default"
            hasIcon
            iconLeft={<MagnifyingGlass weight="regular" />}
            placeholder="Faça aqui a busca por produto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <div className="w-full bg-[var(--neutral-surface-default)] border border-[var(--border-color-default)] rounded-md rounded-b-none overflow-x-auto overflow-y-visible [-webkit-overflow-scrolling:touch]">
        <table className="w-full border-collapse table-fixed min-w-[1100px] max-[1366px]:min-w-[1100px] max-[1024px]:min-w-[900px] max-[768px]:min-w-0 max-[768px]:block max-[480px]:min-w-[700px]">
          <thead className="bg-[var(--neutral-surface-default)] max-[768px]:hidden">
            <tr>
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  className={`px-[var(--padding-lg)] py-[var(--padding-lg)] text-left body-m-medium font-[var(--font-family-brand)] text-[var(--neutral-text-default)] border-b border-[var(--border-color-default)] whitespace-nowrap overflow-hidden text-ellipsis ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : ''} ${col.key === 'produto' ? 'w-[25%]' : col.key === 'tipo' ? 'w-[10%]' : ''}`}
                >
                  {col.label}
                </th>
              ))}
              <th className="px-[var(--padding-lg)] py-[var(--padding-lg)] text-center w-[6%] min-w-[60px] max-[1366px]:min-w-[50px] max-[1024px]:min-w-[45px] whitespace-nowrap border-b border-[var(--border-color-default)]"></th>
            </tr>
          </thead>
          <tbody className="max-[768px]:block">
            {currentItems.map((item, idx) => {
              const isLastRow = idx === currentItems.length - 1;
              return (
                <tr key={idx} className={`max-[768px]:block max-[768px]:mb-[var(--gap-md)] max-[768px]:bg-[var(--neutral-surface-default)] max-[768px]:border max-[768px]:border-[var(--border-color-default)] max-[768px]:rounded-md max-[768px]:p-[var(--padding-md)] max-[768px]:box-border ${idx % 2 === 0 ? 'bg-[var(--neutral-surface-default)]' : 'bg-[var(--neutral-surface-dark)]'}`}>
                  {COLUMNS.map((col) => (
                    <td
                      key={col.key}
                      className={`px-[var(--padding-lg)] py-[var(--padding-sm)] font-[var(--font-family-brand)] text-[var(--font-size-x8)] leading-[var(--line-height-x10)] font-[var(--font-weight-300)] text-[var(--neutral-text-default)] ${!isLastRow ? 'border-b border-[var(--border-color-default)]' : ''} overflow-hidden text-ellipsis ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : ''} ${col.key === 'produto' ? 'w-[25%]' : col.key === 'tipo' ? 'w-[10%]' : ''} max-[768px]:flex max-[768px]:justify-between max-[768px]:items-center max-[768px]:px-0 max-[768px]:py-[var(--padding-xs)] max-[768px]:text-left max-[768px]:bg-transparent max-[480px]:text-[var(--font-size-x7)] max-[480px]:px-[var(--padding-sm)]`}
                    >
                      {item[col.key as keyof StockItem]}
                    </td>
                  ))}
                  <td className={`px-[var(--padding-lg)] py-[var(--padding-sm)] text-center ${!isLastRow ? 'border-b border-[var(--border-color-default)]' : ''} max-[768px]:justify-end max-[768px]:pt-[var(--padding-sm)] max-[768px]:pb-0`}>
                    <div className="flex justify-center items-center w-[var(--sizings-x7)] h-[var(--sizings-x7)]">
                      <button className="bg-transparent border-none p-0 w-[var(--sizings-x7)] h-[var(--sizings-x7)] flex items-center justify-center cursor-pointer text-[var(--neutral-text-subtle)] transition-colors hover:text-[var(--branding-stroke-default)]">
                        <DotsThreeVertical weight="regular" className="w-full h-full" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        itemsPerPage={itemsPerPage}
        totalItems={totalItems}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={(items) => {
          setItemsPerPage(items);
          setCurrentPage(1);
        }}
      />
    </div>
  );
};

export default StockPage;
