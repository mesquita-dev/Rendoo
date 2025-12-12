export type StockItem = {
  produto: string;
  tipo: string;
  quantidade: string;
  validade: string;
  lote: string;
  local: string;
  ultimoUso: string;
};

export const ALL_STOCK_ITEMS: StockItem[] = [
  { produto: 'Soja Premium', tipo: 'Semente', quantidade: '1500 kg', validade: '15/03/2025', lote: 'LOT-001', local: 'Galpão A', ultimoUso: '10/01/2025' },
  { produto: 'Milho', tipo: 'Semente', quantidade: '800 kg', validade: '10/02/2025', lote: 'LOT-002', local: 'Galpão B', ultimoUso: '05/01/2025' },
  { produto: 'Fertilizante NPK', tipo: 'Fertilizante', quantidade: '2500 kg', validade: '20/04/2025', lote: 'LOT-003', local: 'Galpão A', ultimoUso: '12/01/2025' },
  { produto: 'Herbicida Glifosato', tipo: 'Defensivo', quantidade: '500 L', validade: '30/05/2025', lote: 'LOT-004', local: 'Galpão C', ultimoUso: '08/02/2025' },
  { produto: 'Adubo Orgânico', tipo: 'Fertilizante', quantidade: '3200 kg', validade: '15/06/2025', lote: 'LOT-005', local: 'Galpão A', ultimoUso: '15/01/2025' },
  { produto: 'Inseticida', tipo: 'Defensivo', quantidade: '1200 L', validade: '25/07/2025', lote: 'LOT-006', local: 'Galpão C', ultimoUso: '20/01/2025' },
  { produto: 'Fungicida', tipo: 'Defensivo', quantidade: '800 L', validade: '10/08/2025', lote: 'LOT-007', local: 'Galpão C', ultimoUso: '05/02/2025' },
  { produto: 'Calcário Agrícola', tipo: 'Corretivo', quantidade: '5000 kg', validade: '05/09/2025', lote: 'LOT-008', local: 'Galpão B', ultimoUso: '18/01/2025' },
  { produto: 'Adubo Foliar', tipo: 'Fertilizante', quantidade: '600 L', validade: '20/10/2025', lote: 'LOT-009', local: 'Galpão A', ultimoUso: '22/01/2025' },
  { produto: 'Corretivo de Solo', tipo: 'Corretivo', quantidade: '2800 kg', validade: '15/11/2025', lote: 'LOT-010', local: 'Galpão B', ultimoUso: '10/02/2025' },
  { produto: 'Defensivo Agrícola', tipo: 'Defensivo', quantidade: '950 L', validade: '22/12/2025', lote: 'LOT-011', local: 'Galpão C', ultimoUso: '25/01/2025' },
  { produto: 'Adubo Nitrogenado', tipo: 'Fertilizante', quantidade: '1800 kg', validade: '08/01/2026', lote: 'LOT-012', local: 'Galpão A', ultimoUso: '28/01/2025' },
  { produto: 'Bioestimulante', tipo: 'Fertilizante', quantidade: '450 L', validade: '14/02/2026', lote: 'LOT-013', local: 'Galpão A', ultimoUso: '02/02/2025' },
  { produto: 'Micronutrientes', tipo: 'Fertilizante', quantidade: '750 L', validade: '20/03/2026', lote: 'LOT-014', local: 'Galpão A', ultimoUso: '05/02/2025' },
  { produto: 'Fosfato Natural', tipo: 'Fertilizante', quantidade: '2200 kg', validade: '25/04/2026', lote: 'LOT-015', local: 'Galpão B', ultimoUso: '08/02/2025' },
  { produto: 'Potássio Cloreto', tipo: 'Fertilizante', quantidade: '1600 kg', validade: '10/05/2026', lote: 'LOT-016', local: 'Galpão B', ultimoUso: '12/02/2025' },
  { produto: 'Inoculante', tipo: 'Inoculante', quantidade: '350 L', validade: '15/06/2026', lote: 'LOT-017', local: 'Galpão A', ultimoUso: '15/02/2025' },
  { produto: 'Adubo Potássico', tipo: 'Fertilizante', quantidade: '1900 kg', validade: '20/07/2026', lote: 'LOT-018', local: 'Galpão B', ultimoUso: '18/02/2025' },
  { produto: 'Fertilizante Foliar', tipo: 'Fertilizante', quantidade: '680 L', validade: '25/08/2026', lote: 'LOT-019', local: 'Galpão A', ultimoUso: '20/02/2025' },
  { produto: 'Adubo Completo', tipo: 'Fertilizante', quantidade: '2400 kg', validade: '30/09/2026', lote: 'LOT-020', local: 'Galpão B', ultimoUso: '22/02/2025' },
  { produto: 'Herbicida Seletivo', tipo: 'Defensivo', quantidade: '520 L', validade: '05/10/2026', lote: 'LOT-021', local: 'Galpão C', ultimoUso: '25/02/2025' },
  { produto: 'Fungicida Sistêmico', tipo: 'Defensivo', quantidade: '880 L', validade: '10/11/2026', lote: 'LOT-022', local: 'Galpão C', ultimoUso: '28/02/2025' },
  { produto: 'Inseticida Biológico', tipo: 'Defensivo', quantidade: '420 L', validade: '15/12/2026', lote: 'LOT-023', local: 'Galpão C', ultimoUso: '02/03/2025' },
  { produto: 'Adubo Orgânico Líquido', tipo: 'Fertilizante', quantidade: '1100 L', validade: '20/01/2027', lote: 'LOT-024', local: 'Galpão A', ultimoUso: '05/03/2025' },
  { produto: 'Fertilizante Granulado', tipo: 'Fertilizante', quantidade: '3000 kg', validade: '25/02/2027', lote: 'LOT-025', local: 'Galpão B', ultimoUso: '08/03/2025' },
];

