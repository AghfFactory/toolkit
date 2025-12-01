# Payment Module Quick Start Guide

Get up and running with payments in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install @tanstack/react-query zustand zod react-hook-form @hookform/resolvers
```

## Step 2: Configure API URL

Edit `payment/services/paymentService.ts`:

```typescript
let API_BASE_URL = 'https://your-api.com';
```

## Step 3: Use Payment Form

```tsx
import { PaymentForm } from './payment';

function Checkout() {
  return (
    <PaymentForm
      defaultAmount={99.99}
      defaultCurrency="USD"
      onSuccess={(payment) => {
        console.log('Payment successful!', payment);
      }}
    />
  );
}
```

## Step 4: Display Payment History

```tsx
import { PaymentHistory } from './payment';

function Payments() {
  return (
    <div>
      <h1>Payment History</h1>
      <PaymentHistory />
    </div>
  );
}
```

## Step 5: Manage Payment Methods

```tsx
import { PaymentMethodsList } from './payment';

function PaymentMethods() {
  return (
    <div>
      <h1>Payment Methods</h1>
      <PaymentMethodsList />
    </div>
  );
}
```

## Step 6: Use Payment Hooks

```tsx
import { useCreatePayment, usePayments } from './payment';

function MyComponent() {
  const { data: payments } = usePayments();
  const createPayment = useCreatePayment();

  const handlePay = async () => {
    await createPayment.mutateAsync({
      amount: 99.99,
      currency: 'USD',
      paymentMethodId: 'pm_123',
    });
  };

  return (
    <button onClick={handlePay}>Pay $99.99</button>
  );
}
```

## That's It! 🎉

Your payment system is ready to use. Check out the examples folder for more complete implementations.

## Security Reminder

⚠️ **Important**: This module handles UI only. Your backend MUST:
- Use a PCI-compliant payment processor (Stripe, PayPal, etc.)
- Never store full card details
- Validate all payment data server-side
- Use HTTPS for all payment transactions

## Need Help?

- See `README.md` for detailed documentation
- See `examples/` folder for complete examples
- Make sure your backend API matches the expected endpoints

