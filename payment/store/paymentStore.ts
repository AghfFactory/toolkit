/**
 * Zustand Payment Store
 * 
 * Centralized state management for payments.
 * Manages payments, payment methods, invoices, and subscriptions.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Payment,
  PaymentMethod,
  Invoice,
  Subscription,
  PaymentState,
} from '../types';

interface PaymentStore extends PaymentState {
  // Payment actions
  setPayments: (payments: Payment[]) => void;
  addPayment: (payment: Payment) => void;
  updatePayment: (paymentId: string, updates: Partial<Payment>) => void;
  removePayment: (paymentId: string) => void;
  
  // Payment method actions
  setPaymentMethods: (methods: PaymentMethod[]) => void;
  addPaymentMethod: (method: PaymentMethod) => void;
  updatePaymentMethod: (methodId: string, updates: Partial<PaymentMethod>) => void;
  removePaymentMethod: (methodId: string) => void;
  setDefaultPaymentMethod: (methodId: string) => void;
  
  // Invoice actions
  setInvoices: (invoices: Invoice[]) => void;
  addInvoice: (invoice: Invoice) => void;
  updateInvoice: (invoiceId: string, updates: Partial<Invoice>) => void;
  removeInvoice: (invoiceId: string) => void;
  
  // Subscription actions
  setSubscriptions: (subscriptions: Subscription[]) => void;
  addSubscription: (subscription: Subscription) => void;
  updateSubscription: (subscriptionId: string, updates: Partial<Subscription>) => void;
  removeSubscription: (subscriptionId: string) => void;
  
  // Utility actions
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  clearAll: () => void;
}

const initialState: PaymentState = {
  payments: [],
  paymentMethods: [],
  invoices: [],
  subscriptions: [],
  isLoading: false,
  error: null,
};

export const usePaymentStore = create<PaymentStore>()(
  persist(
    (set) => ({
      ...initialState,
      
      // Payment actions
      setPayments: (payments) => set({ payments }),
      
      addPayment: (payment) =>
        set((state) => ({
          payments: [payment, ...state.payments],
        })),
      
      updatePayment: (paymentId, updates) =>
        set((state) => ({
          payments: state.payments.map((payment) =>
            payment.id === paymentId ? { ...payment, ...updates } : payment
          ),
        })),
      
      removePayment: (paymentId) =>
        set((state) => ({
          payments: state.payments.filter((payment) => payment.id !== paymentId),
        })),
      
      // Payment method actions
      setPaymentMethods: (methods) => set({ paymentMethods: methods }),
      
      addPaymentMethod: (method) =>
        set((state) => ({
          paymentMethods: [...state.paymentMethods, method],
        })),
      
      updatePaymentMethod: (methodId, updates) =>
        set((state) => ({
          paymentMethods: state.paymentMethods.map((method) =>
            method.id === methodId ? { ...method, ...updates } : method
          ),
        })),
      
      removePaymentMethod: (methodId) =>
        set((state) => ({
          paymentMethods: state.paymentMethods.filter((method) => method.id !== methodId),
        })),
      
      setDefaultPaymentMethod: (methodId) =>
        set((state) => ({
          paymentMethods: state.paymentMethods.map((method) => ({
            ...method,
            isDefault: method.id === methodId,
          })),
        })),
      
      // Invoice actions
      setInvoices: (invoices) => set({ invoices }),
      
      addInvoice: (invoice) =>
        set((state) => ({
          invoices: [invoice, ...state.invoices],
        })),
      
      updateInvoice: (invoiceId, updates) =>
        set((state) => ({
          invoices: state.invoices.map((invoice) =>
            invoice.id === invoiceId ? { ...invoice, ...updates } : invoice
          ),
        })),
      
      removeInvoice: (invoiceId) =>
        set((state) => ({
          invoices: state.invoices.filter((invoice) => invoice.id !== invoiceId),
        })),
      
      // Subscription actions
      setSubscriptions: (subscriptions) => set({ subscriptions }),
      
      addSubscription: (subscription) =>
        set((state) => ({
          subscriptions: [...state.subscriptions, subscription],
        })),
      
      updateSubscription: (subscriptionId, updates) =>
        set((state) => ({
          subscriptions: state.subscriptions.map((subscription) =>
            subscription.id === subscriptionId
              ? { ...subscription, ...updates }
              : subscription
          ),
        })),
      
      removeSubscription: (subscriptionId) =>
        set((state) => ({
          subscriptions: state.subscriptions.filter(
            (subscription) => subscription.id !== subscriptionId
          ),
        })),
      
      // Utility actions
      setIsLoading: (isLoading) => set({ isLoading }),
      
      setError: (error) => set({ error }),
      
      clearAll: () => set({ ...initialState }),
    }),
    {
      name: 'payment-storage',
      partialize: (state) => ({
        paymentMethods: state.paymentMethods,
        // Don't persist payments, invoices, or subscriptions (fetch from server)
      }),
    }
  )
);

