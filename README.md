<img align="right" src=".github/icon.svg" width="84" height="84" alt="Three connected modular tiles with a shared center">

# @erp-modules/shared

[Discussions](https://github.com/ahmedsamirahmedsamir/erp-shared-module/discussions) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [MIT license](LICENSE)

Shared utilities, components, and hooks for ERP modules.

## Installation

This package is used internally by ERP modules. Import from `@erp-modules/shared` in module components.

## Usage

### API Client

```typescript
import { api } from '@erp-modules/shared'

// GET request
const response = await api.get('/api/v1/resource')

// POST request
const response = await api.post('/api/v1/resource', { data })
```

### Hooks

#### useModuleQuery

```typescript
import { useModuleQuery } from '@erp-modules/shared'

const { data, isLoading } = useModuleQuery(
  ['products'],
  '/api/v1/inventory/products'
)
```

#### useModuleMutation

```typescript
import { useCreateMutation } from '@erp-modules/shared'

const createProduct = useCreateMutation(
  '/api/v1/inventory/products',
  ['products'],
  'Product created successfully'
)

createProduct.mutate({ name: 'New Product' })
```

### Utilities

```typescript
import { formatCurrency, formatDate } from '@erp-modules/shared'

const price = formatCurrency(1234.56) // "$1,234.56"
const date = formatDate(new Date()) // "12/25/2023"
```

### Components

```typescript
import { LoadingSpinner } from '@erp-modules/shared'

<LoadingSpinner text="Loading..." size="md" />
```

## Features

- **API Client**: Pre-configured axios instance with auth interceptors
- **React Query Hooks**: Consistent data fetching and mutations
- **Formatting Utils**: Currency, dates, numbers, etc.
- **Shared Components**: Loading spinners, common UI elements
- **TypeScript Support**: Full type definitions

## Development

The shared library is automatically available to all modules in the `erp-modules/` directory.
