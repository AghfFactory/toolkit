/**
 * Zod Validation Schemas
 * 
 * Reusable validation schemas for payment forms.
 */

import { z } from 'zod';

// Currency validation
export const currencySchema = z
  .string()
  .length(3, 'Currency must be 3 characters (e.g., USD, EUR)')
  .toUpperCase();

// Amount validation (must be positive)
export const amountSchema = z
  .number()
  .positive('Amount must be greater than 0')
  .refine((val) => {
    // Check for reasonable max amount (adjust as needed)
    return val <= 1000000;
  }, { message: 'Amount is too large' })
  .refine((val) => {
    // Check decimal places (max 2 for most currencies)
    const decimals = val.toString().split('.')[1];
    return !decimals || decimals.length <= 2;
  }, { message: 'Amount can have at most 2 decimal places' });

// Card number validation (Luhn algorithm)
const validateCardNumber = (cardNumber: string): boolean => {
  const cleaned = cardNumber.replace(/\s/g, '');
  if (!/^\d{13,19}$/.test(cleaned)) return false;
  
  let sum = 0;
  let isEven = false;
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i]);
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    isEven = !isEven;
  }
  return sum % 10 === 0;
};

// Card number schema
export const cardNumberSchema = z
  .string()
  .min(1, 'Card number is required')
  .regex(/^[\d\s]+$/, 'Card number must contain only digits and spaces')
  .refine(
    (val) => validateCardNumber(val),
    { message: 'Invalid card number' }
  );

// Expiry month validation
export const expiryMonthSchema = z
  .number()
  .min(1, 'Invalid month')
  .max(12, 'Invalid month');

// Expiry year validation
export const expiryYearSchema = z
  .number()
  .min(new Date().getFullYear(), 'Card has expired')
  .max(new Date().getFullYear() + 20, 'Invalid year');

// CVV validation
export const cvvSchema = z
  .string()
  .regex(/^\d{3,4}$/, 'CVV must be 3 or 4 digits')
  .min(1, 'CVV is required');

// Cardholder name validation
export const cardholderNameSchema = z
  .string()
  .min(1, 'Cardholder name is required')
  .min(2, 'Name must be at least 2 characters')
  .max(100, 'Name must be less than 100 characters')
  .trim();

// Card schema
export const cardSchema = z.object({
  number: cardNumberSchema,
  expiryMonth: expiryMonthSchema,
  expiryYear: expiryYearSchema,
  cvv: cvvSchema,
  name: cardholderNameSchema,
  saveCard: z.boolean().optional().default(false),
});

// Payment method type schema
export const paymentMethodTypeSchema = z.enum([
  'card',
  'paypal',
  'bank_transfer',
  'crypto',
  'wallet',
]);

// Create payment method schema
export const createPaymentMethodSchema = z.object({
  type: paymentMethodTypeSchema,
  card: cardSchema.optional(),
  isDefault: z.boolean().optional().default(false),
});

// Create payment schema
export const createPaymentSchema = z.object({
  amount: amountSchema,
  currency: currencySchema.default('USD'),
  paymentMethodId: z.string().uuid().optional(),
  description: z.string().max(500).optional(),
  invoiceId: z.string().uuid().optional(),
  card: cardSchema.optional(),
  metadata: z.record(z.any()).optional(),
}).refine(
  (data) => {
    // Must have either paymentMethodId or card details
    return !!(data.paymentMethodId || data.card);
  },
  {
    message: 'Either payment method ID or card details must be provided',
    path: ['paymentMethodId'],
  }
);

// Refund schema
export const refundSchema = z.object({
  paymentId: z.string().uuid(),
  amount: amountSchema.optional(),
  reason: z.string().max(500).optional(),
});

// Subscription creation schema
export const createSubscriptionSchema = z.object({
  planId: z.string().min(1, 'Plan ID is required'),
  paymentMethodId: z.string().uuid().optional(),
  card: cardSchema.optional(),
  metadata: z.record(z.any()).optional(),
}).refine(
  (data) => {
    return !!(data.paymentMethodId || data.card);
  },
  {
    message: 'Either payment method ID or card details must be provided',
    path: ['paymentMethodId'],
  }
);

// Type exports from schemas
export type CreatePaymentFormData = z.infer<typeof createPaymentSchema>;
export type CreatePaymentMethodFormData = z.infer<typeof createPaymentMethodSchema>;
export type RefundFormData = z.infer<typeof refundSchema>;
export type CreateSubscriptionFormData = z.infer<typeof createSubscriptionSchema>;
export type CardFormData = z.infer<typeof cardSchema>;

