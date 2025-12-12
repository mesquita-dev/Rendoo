# Rendoo - Design System

Aplicação React com TypeScript baseada em shadcn/ui, utilizando tokens de design system customizados.

## 🚀 Início Rápido

### Instalação

```bash
# Instalar dependências
npm install
```

### Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build

```bash
# Criar build de produção
npm run build
```

### Preview

```bash
# Visualizar build de produção
npm run preview
```

## 📁 Estrutura do Projeto

```
Rendoo/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Button.tsx       # Componente Button
│   │   └── Button.css       # Estilos do Button
│   ├── lib/                 # Utilitários
│   │   └── utils.ts         # Funções utilitárias (cn)
│   ├── App.tsx              # Componente principal
│   ├── main.tsx             # Entry point
│   └── index.css            # Estilos globais
├── design-system/           # Design System
│   ├── tokens/              # Tokens CSS
│   │   ├── primitives.css   # Tokens primitivos
│   │   └── semantic.css     # Tokens semânticos
│   ├── styles/              # Estilos base
│   │   └── typography.css   # Tipografia
│   └── index.css            # Entry point do design system
├── components.json          # Configuração shadcn/ui
├── tailwind.config.js       # Configuração Tailwind
├── tsconfig.json            # Configuração TypeScript
└── vite.config.ts           # Configuração Vite
```

## 🎨 Design System

O design system utiliza tokens CSS customizados definidos em `design-system/tokens/`. Todos os componentes devem usar exclusivamente esses tokens.

### Tokens Disponíveis

- **Cores**: `--colors-*`, `--branding-*`, `--neutral-*`, `--error-*`
- **Tipografia**: `--font-size-*`, `--font-weight-*`, `--line-height-*`
- **Espaçamento**: `--sizings-*`, `--padding-*`, `--gap-*`
- **Bordas**: `--border-*`, `--radius-*`

## 🧩 Componentes

### Button

Componente de botão com suporte a múltiplos estados e tipos.

**Props:**
- `state`: 'default' | 'hover' | 'pressed' | 'disabled'
- `type`: 'accent' | 'outline'
- `hasLabel`: boolean
- `label`: string
- `hasIconLeft`: boolean
- `iconLeft`: ReactNode
- `hasIconRight`: boolean
- `iconRight`: ReactNode
- `disabled`: boolean

**Exemplo:**
```tsx
import Button from '@/components/Button';

<Button 
  type="accent" 
  state="default" 
  hasLabel 
  label="Clique aqui"
  hasIconLeft 
  iconLeft="→"
/>
```

## 🛠️ Tecnologias

- **React 18** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool
- **Tailwind CSS** - Framework CSS
- **shadcn/ui** - Base de componentes
- **Design System Customizado** - Tokens e estilos

## 📝 Scripts

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run preview` - Visualiza build de produção
- `npm run lint` - Executa linter

## 🔧 Configuração shadcn/ui

Para adicionar novos componentes do shadcn/ui:

```bash
npx shadcn-ui@latest add [component-name]
```

Os componentes serão adicionados em `src/components/ui/`.

