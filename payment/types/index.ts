/**
 * Payment Types
 * 
 * Core type definitions for the payment module.
 * Extend these types based on your backend API structure.
 */

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'bank_transfer' | 'crypto' | 'wallet';
  label: string;
  last4?: string; // Last 4 digits for cards
  brand?: string; // Card brand (visa, mastercard, etc.)
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  createdAt: string;
  metadata?: Record<string, any>;
}

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'succeeded' | 'failed' | 'refunded' | 'canceled';
  paymentMethodId?: string;
  paymentMethod?: PaymentMethod;
  description?: string;
  metadata?: Record<string, any>;
  
  // Invoice related
  invoiceId?: string;
  invoiceNumber?: string;
  
  // Subscription related
  subscriptionId?: string;
  
  // Transaction details
  transactionId?: string;
  receiptUrl?: string;
  refundId?: string;
  
  // Timestamps
  createdAt: string;
  updatedAt: string;
  paidAt?: string;
  failedAt?: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'draft' | 'open' | 'paid' | 'void' | 'uncollectible';
  dueDate?: string;
  paidAt?: string;
  items: InvoiceItem[];
  subtotal: number;
  tax?: number;
  discount?: number;
  total: number;
  description?: string;
  pdfUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  metadata?: Record<string, any>;
}

export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  planName: string;
  status: 'active' | 'canceled' | 'past_due' | 'trialing' | 'unpaid';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  canceledAt?: string;
  trialEnd?: string;
  paymentMethodId?: string;
  amount: number;
  currency: string;
  interval: 'day' | 'week' | 'month' | 'year';
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePaymentPayload {
  amount: number;
  currency: string;
  paymentMethodId?: string;
  description?: string;
  invoiceId?: string;
  metadata?: Record<string, any>;
  
  // Card payment details (if new card)
  card?: {
    number: string;
    expiryMonth: number;
    expiryYear: number;
    cvv: string;
    name: string;
    saveCard?: boolean;
  };
}

export interface CreatePaymentMethodPayload {
  type: 'card' | 'paypal' | 'bank_transfer';
  card?: {
    number: string;
    expiryMonth: number;
    expiryYear: number;
    cvv: string;
    name: string;
  };
  isDefault?: boolean;
  metadata?: Record<string, any>;
}

export interface RefundPayload {
  paymentId: string;
  amount?: number; // Partial refund if specified
  reason?: string;
}

export interface PaymentState {
  payments: Payment[];
  paymentMethods: PaymentMethod[];
  invoices: Invoice[];
  subscriptions: Subscription[];
  isLoading: boolean;
  error: string | null;
}

export interface PaymentContextType {
  payments: Payment[];
  paymentMethods: PaymentMethod[];
  invoices: Invoice[];
  subscriptions: Subscription[];
  isLoading: boolean;
  error: string | null;
  createPayment: (payload: CreatePaymentPayload) => Promise<Payment>;
  createPaymentMethod: (payload: CreatePaymentMethodPayload) => Promise<PaymentMethod>;
  deletePaymentMethod: (id: string) => Promise<void>;
  refundPayment: (payload: RefundPayload) => Promise<Payment>;
  fetchPayments: () => Promise<void>;
  fetchPaymentMethods: () => Promise<void>;
  fetchInvoices: () => Promise<void>;
  fetchSubscriptions: () => Promise<void>;
}

