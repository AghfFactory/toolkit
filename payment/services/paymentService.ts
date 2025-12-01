/**
 * Payment Service
 * 
 * API service layer for payment operations.
 * Replace the implementation with your actual backend API endpoints.
 */

import type {
  Payment,
  PaymentMethod,
  Invoice,
  Subscription,
  CreatePaymentPayload,
  CreatePaymentMethodPayload,
  RefundPayload,
} from '../types';

// Base API URL - customize this for your backend
let API_BASE_URL = '/api';

// Allow manual override
export function setApiBaseUrl(url: string) {
  API_BASE_URL = url;
}

// Helper function to handle API requests
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  // Get auth token from localStorage (same as auth module)
  const token = localStorage.getItem('auth-storage')
    ? JSON.parse(localStorage.getItem('auth-storage') || '{}')?.state?.token
    : null;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: response.statusText || 'An error occurred',
      }));
      throw new Error(error.message || 'Request failed');
    }

    return response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Network error occurred');
  }
}

/**
 * Payment Service
 * 
 * All payment API calls should be implemented here.
 * Modify these functions to match your backend API structure.
 */
export const paymentService = {
  /**
   * Get all payments
   */
  getPayments: async (limit = 50, offset = 0): Promise<Payment[]> => {
    const params = new URLSearchParams({
      limit: limit.toString(),
      offset: offset.toString(),
    });
    return apiRequest<Payment[]>(`/payments?${params}`);
  },

  /**
   * Get single payment by ID
   */
  getPayment: async (paymentId: string): Promise<Payment> => {
    return apiRequest<Payment>(`/payments/${paymentId}`);
  },

  /**
   * Create a new payment
   */
  createPayment: async (payload: CreatePaymentPayload): Promise<Payment> => {
    return apiRequest<Payment>('/payments', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  /**
   * Refund a payment
   */
  refundPayment: async (payload: RefundPayload): Promise<Payment> => {
    return apiRequest<Payment>(`/payments/${payload.paymentId}/refund`, {
      method: 'POST',
      body: JSON.stringify({
        amount: payload.amount,
        reason: payload.reason,
      }),
    });
  },

  /**
   * Get all payment methods
   */
  getPaymentMethods: async (): Promise<PaymentMethod[]> => {
    return apiRequest<PaymentMethod[]>('/payment-methods');
  },

  /**
   * Create a payment method
   */
  createPaymentMethod: async (
    payload: CreatePaymentMethodPayload
  ): Promise<PaymentMethod> => {
    return apiRequest<PaymentMethod>('/payment-methods', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  /**
   * Update a payment method
   */
  updatePaymentMethod: async (
    methodId: string,
    updates: Partial<PaymentMethod>
  ): Promise<PaymentMethod> => {
    return apiRequest<PaymentMethod>(`/payment-methods/${methodId}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  },

  /**
   * Delete a payment method
   */
  deletePaymentMethod: async (methodId: string): Promise<void> => {
    return apiRequest<void>(`/payment-methods/${methodId}`, {
      method: 'DELETE',
    });
  },

  /**
   * Set default payment method
   */
  setDefaultPaymentMethod: async (methodId: string): Promise<void> => {
    return apiRequest<void>(`/payment-methods/${methodId}/set-default`, {
      method: 'POST',
    });
  },

  /**
   * Get all invoices
   */
  getInvoices: async (limit = 50, offset = 0): Promise<Invoice[]> => {
    const params = new URLSearchParams({
      limit: limit.toString(),
      offset: offset.toString(),
    });
    return apiRequest<Invoice[]>(`/invoices?${params}`);
  },

  /**
   * Get single invoice by ID
   */
  getInvoice: async (invoiceId: string): Promise<Invoice> => {
    return apiRequest<Invoice>(`/invoices/${invoiceId}`);
  },

  /**
   * Get invoice PDF
   */
  getInvoicePDF: async (invoiceId: string): Promise<string> => {
    const result = await apiRequest<{ url: string }>(
      `/invoices/${invoiceId}/pdf`
    );
    return result.url;
  },

  /**
   * Get all subscriptions
   */
  getSubscriptions: async (): Promise<Subscription[]> => {
    return apiRequest<Subscription[]>('/subscriptions');
  },

  /**
   * Get single subscription by ID
   */
  getSubscription: async (subscriptionId: string): Promise<Subscription> => {
    return apiRequest<Subscription>(`/subscriptions/${subscriptionId}`);
  },

  /**
   * Create a subscription
   */
  createSubscription: async (payload: {
    planId: string;
    paymentMethodId?: string;
    card?: CreatePaymentMethodPayload['card'];
  }): Promise<Subscription> => {
    return apiRequest<Subscription>('/subscriptions', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  /**
   * Update a subscription
   */
  updateSubscription: async (
    subscriptionId: string,
    updates: Partial<Subscription>
  ): Promise<Subscription> => {
    return apiRequest<Subscription>(`/subscriptions/${subscriptionId}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  },

  /**
   * Cancel a subscription
   */
  cancelSubscription: async (
    subscriptionId: string,
    cancelImmediately = false
  ): Promise<Subscription> => {
    return apiRequest<Subscription>(
      `/subscriptions/${subscriptionId}/cancel`,
      {
        method: 'POST',
        body: JSON.stringify({ cancelImmediately }),
      }
    );
  },
};

