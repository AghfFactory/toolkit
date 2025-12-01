# Reusable Payment Module

A modular and reusable payment processing feature built with React, TypeScript, Zod, React Query, and Zustand.

## Features

- ✅ Process payments with card or saved payment methods
- ✅ Save and manage payment methods
- ✅ Payment history with filtering
- ✅ Invoice management
- ✅ Subscription management
- ✅ Refund processing
- ✅ Form validation with Zod (including Luhn algorithm for card validation)
- ✅ State management with Zustand
- ✅ API integration with React Query
- ✅ TypeScript support
- ✅ Tailwind CSS styling
- ✅ Fully reusable and modular

## Installation

This module requires the following dependencies:

```bash
npm install @tanstack/react-query zustand zod react-hook-form @hookform/resolvers
```

Or with yarn:

```bash
yarn add @tanstack/react-query zustand zod react-hook-form @hookform/resolvers
```

## Quick Start

### 1. Use Payment Form

```tsx
import { PaymentForm } from './payment';

function CheckoutPage() {
  return (
    <PaymentForm
      defaultAmount={99.99}
      defaultCurrency="USD"
      description="Premium Plan"
      onSuccess={(payment) => {
        console.log('Payment successful:', payment);
      }}
    />
  );
}
```

### 2. Display Payment History

```tsx
import { PaymentHistory } from './payment';

function PaymentsPage() {
  return (
    <div>
      <h1>My Payments</h1>
      <PaymentHistory />
    </div>
  );
}
```

### 3. Manage Payment Methods

```tsx
import { PaymentMethodsList } from './payment';

function PaymentMethodsPage() {
  return (
    <div>
      <h1>Payment Methods</h1>
      <PaymentMethodsList />
    </div>
  );
}
```

### 4. Use Payment Hooks

```tsx
import { useCreatePayment, usePayments } from './payment';

function PaymentComponent() {
  const { data: payments } = usePayments();
  const createPayment = useCreatePayment();

  const handlePayment = async () => {
    await createPayment.mutateAsync({
      amount: 99.99,
      currency: 'USD',
      paymentMethodId: 'pm_123',
    });
  };

  return (
    <div>
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
}
```

## API Configuration

Update the API base URL in `payment/services/paymentService.ts`:

```typescript
let API_BASE_URL = 'https://your-api.com';
```

Or use the exported setter:

```tsx
import { setPaymentApiBaseUrl } from './payment';

setPaymentApiBaseUrl('https://your-api.com');
```

## Expected API Endpoints

Your backend should implement these endpoints:

### Payments
- `GET /payments` - Get all payments
- `GET /payments/:id` - Get single payment
- `POST /payments` - Create payment
- `POST /payments/:id/refund` - Refund payment

### Payment Methods
- `GET /payment-methods` - Get all payment methods
- `POST /payment-methods` - Create payment method
- `PATCH /payment-methods/:id` - Update payment method
- `DELETE /payment-methods/:id` - Delete payment method
- `POST /payment-methods/:id/set-default` - Set default payment method

### Invoices
- `GET /invoices` - Get all invoices
- `GET /invoices/:id` - Get single invoice
- `GET /invoices/:id/pdf` - Get invoice PDF

### Subscriptions
- `GET /subscriptions` - Get all subscriptions
- `GET /subscriptions/:id` - Get single subscription
- `POST /subscriptions` - Create subscription
- `PATCH /subscriptions/:id` - Update subscription
- `POST /subscriptions/:id/cancel` - Cancel subscription

### API Response Format

Payment endpoints should return:

```typescript
{
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'succeeded' | 'failed' | 'refunded' | 'canceled';
  // ... other fields
}
```

## Available Components

- `PaymentForm` - Payment form with card input or saved methods
- `PaymentHistory` - List of past payments with pagination
- `PaymentMethodsList` - Manage saved payment methods

## Available Hooks

- `usePayment()` - Get current payment state from store
- `usePayments()` - Fetch payments
- `usePaymentById(id)` - Fetch single payment
- `useCreatePayment()` - Create payment mutation
- `useRefundPayment()` - Refund payment mutation
- `usePaymentMethods()` - Fetch payment methods
- `useCreatePaymentMethod()` - Create payment method mutation
- `useDeletePaymentMethod()` - Delete payment method mutation
- `useSetDefaultPaymentMethod()` - Set default payment method mutation
- `useInvoices()` - Fetch invoices
- `useInvoiceById(id)` - Fetch single invoice
- `useSubscriptions()` - Fetch subscriptions
- `useCreateSubscription()` - Create subscription mutation
- `useCancelSubscription()` - Cancel subscription mutation

## State Management

Access the payment store directly:

```tsx
import { usePaymentStore } from './payment';

const { payments, paymentMethods, invoices, subscriptions } = usePaymentStore();
```

## Security Notes

⚠️ **Important**: This module does NOT handle PCI compliance. For production:

1. **Never store full card details** in your frontend or backend
2. Use a **PCI-compliant payment processor** (Stripe, PayPal, etc.)
3. Consider using **payment tokenization** or **hosted payment pages**
4. Card validation is done client-side for UX, but server-side validation is required
5. All sensitive data should be encrypted in transit (HTTPS)

## Customization

### Customize Validation Rules

Edit `payment/schemas/index.ts` to adjust validation:

```typescript
export const amountSchema = z
  .number()
  .positive('Amount must be greater than 0')
  .refine((val) => val <= 1000000, { message: 'Amount is too large' });
```

### Customize Payment Methods

Update the types in `payment/types/index.ts`:

```typescript
export interface PaymentMethod {
  type: 'card' | 'paypal' | 'bank_transfer' | 'crypto' | 'wallet' | 'your_type';
  // ... other fields
}
```

### Customize Styling

All components use Tailwind CSS. You can:
1. Override with custom classes via props
2. Modify the components directly
3. Use Tailwind's configuration

## Examples

See the `examples/` folder for complete implementations:
- `PaymentPageExample.tsx` - Complete payment page with tabs

## Migration Guide

To use this payment module in a different project:

1. Copy the entire `payment` folder to your new project
2. Install required dependencies
3. Configure API endpoints in `payment/services/paymentService.ts`
4. Customize types in `payment/types/index.ts` to match your backend
5. **Implement PCI-compliant payment processing** on your backend
6. Start using the components and hooks!

## License

This module is provided as-is for reuse in your projects.

