# Payment Module Structure

This document describes the structure of the reusable payment module.

## Folder Structure

```
payment/
├── components/              # React UI components
│   ├── PaymentForm.tsx     # Payment form with card input
│   ├── PaymentHistory.tsx  # Payment history list
│   ├── PaymentMethodsList.tsx # Saved payment methods
│   └── index.ts            # Component exports
│
├── hooks/                  # React Query hooks
│   └── usePayment.ts       # All payment-related hooks
│
├── schemas/                # Zod validation schemas
│   └── index.ts            # Form validation schemas
│
├── services/               # API service layer
│   └── paymentService.ts   # REST API calls
│
├── store/                  # Zustand state management
│   └── paymentStore.ts     # Payment state store
│
├── types/                  # TypeScript type definitions
│   └── index.ts            # All payment types
│
├── examples/               # Usage examples
│   └── PaymentPageExample.tsx
│
├── index.ts                # Main barrel export
├── README.md               # Main documentation
├── QUICKSTART.md           # Quick start guide
├── STRUCTURE.md            # This file
└── package.example.json    # Required dependencies
```

## Key Files

### Entry Point
- `index.ts` - Main export file, imports everything you need

### Components
All components are self-contained and reusable:
- PaymentForm handles card input and saved methods
- PaymentHistory displays past payments
- PaymentMethodsList manages saved cards
- Fully customizable via props

### Hooks
All hooks use React Query for data fetching:
- Automatic caching
- Loading states
- Error handling
- Optimistic updates

### State Management
Zustand store handles:
- Payments list
- Payment methods
- Invoices
- Subscriptions
- Persistent storage (localStorage for payment methods)

### Validation
Zod schemas validate:
- Card numbers (Luhn algorithm)
- Amounts
- CVV codes
- Expiry dates
- Currency codes

## Usage Flow

1. **Process Payment**: Use `PaymentForm` component
2. **View History**: Use `PaymentHistory` component
3. **Manage Methods**: Use `PaymentMethodsList` component
4. **API Calls**: Customize `paymentService.ts` for your backend
5. **State Access**: Use hooks like `usePayments()`

## Dependencies

See `package.example.json` for required npm packages.

## Security Considerations

⚠️ **CRITICAL**: This module is for UI only. Your backend must:
- Use PCI-compliant payment processors
- Never store full card numbers
- Validate all data server-side
- Encrypt sensitive data
- Use HTTPS only

## Next Steps

1. Install dependencies from `package.example.json`
2. Configure API URL (in paymentService.ts)
3. **Set up PCI-compliant payment processing on backend**
4. Customize types in `types/index.ts` to match your backend
5. Update API endpoints in `services/paymentService.ts`
6. Start using the components in your app!

