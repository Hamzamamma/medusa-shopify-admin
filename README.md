# Shopify Admin Panel

Panel admin completo per Shopify con UI ispirata a Medusa. **Nessuna connessione a Medusa** - il progetto comunica **SOLO** con Shopify Admin API.

## Caratteristiche

- ✅ UI ispirata al panel admin di Medusa
- ✅ Backend **esclusivamente** Shopify Admin API (nessuna connessione Medusa)
- ✅ Next.js 16 con App Router
- ✅ TypeScript
- ✅ Tailwind CSS
- ✅ React Query per data fetching
- ✅ Componenti UI basati su Radix UI

## Setup

### 1. Installazione dipendenze

```bash
npm install
```

### 2. Configurazione variabili ambiente

Crea un file `.env.local` nella root del progetto con le credenziali Shopify:

```env
# Shopify Configuration
SHOPIFY_STORE_URL=your-store.myshopify.com
SHOPIFY_ADMIN_TOKEN=your-admin-api-token
SHOPIFY_STOREFRONT_TOKEN=your-storefront-api-token
SHOPIFY_API_KEY=your-api-key

# Storefront URL (per link di checkout/pagamento)
NEXT_PUBLIC_SHOPIFY_STOREFRONT_URL=https://your-store.myshopify.com

# Base path (se necessario)
NEXT_PUBLIC_BASE_PATH=/
```

### 3. Avvio server di sviluppo

```bash
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000) nel browser.

## Struttura del Progetto

```
medusa-shopify-admin/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (dashboard)/        # Route dashboard
│   │   │   ├── home/           # Dashboard home
│   │   │   ├── products/       # Gestione prodotti
│   │   │   ├── orders/         # Gestione ordini
│   │   │   └── customers/      # Gestione clienti
│   │   └── api/                # API routes
│   │       └── shopify/        # Proxy API Shopify
│   ├── components/             # Componenti React
│   │   ├── layout/             # Componenti layout
│   │   └── ui/                 # Componenti UI base
│   ├── lib/                    # Utilities
│   │   ├── adapters/           # Adapter Shopify → Medusa
│   │   └── shopify-client.ts   # Client Shopify API
│   └── types/                  # TypeScript types
└── package.json
```

## API Routes

Tutte le chiamate a Shopify passano attraverso le API routes Next.js:

- `/api/shopify/products` - Gestione prodotti
- `/api/shopify/orders` - Gestione ordini
- `/api/shopify/customers` - Gestione clienti
- `/api/shopify/collections` - Gestione collezioni
- `/api/shopify/analytics` - Analytics e metriche

## Adapter

Il progetto include adapter che convertono i dati Shopify al formato UI-compatibile, permettendo all'UI di funzionare con il backend Shopify.

## Note Importanti

- **Nessuna connessione a Medusa**: Il progetto funziona **completamente** senza backend Medusa
- **Solo Shopify**: Tutte le API calls vanno **esclusivamente** a Shopify Admin API
- Tutte le chiamate API sono proxy attraverso Next.js per sicurezza
- L'UI mantiene lo stesso look & feel del panel admin di Medusa ma comunica solo con Shopify
