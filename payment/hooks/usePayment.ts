/**
 * React Query Hooks for Payment
 * 
 * Custom hooks that combine React Query with Zustand store
 * for seamless payment state management.
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { usePaymentStore } from '../store/paymentStore';
import { paymentService } from '../services/paymentService';
import type {
  CreatePaymentPayload,
  CreatePaymentMethodPayload,
  RefundPayload,
} from '../types';

/**
 * Hook to get current payment state
 */
export function usePayment() {
  const {
    payments,
    paymentMethods,
    invoices,
    subscriptions,
    isLoading,
    error,
  } = usePaymentStore();

  return {
    payments,
    paymentMethods,
    invoices,
    subscriptions,
    isLoading,
    error,
  };
}

/**
 * Hook to fetch payments
 */
export function usePayments(limit = 50, offset = 0) {
  const queryClient = useQueryClient();
  const { setPayments, setIsLoading, setError } = usePaymentStore();

  return useQuery({
    queryKey: ['payments', limit, offset],
    queryFn: () => paymentService.getPayments(limit, offset),
    onSuccess: (data) => {
      setPayments(data);
      setIsLoading(false);
      setError(null);
    },
    onError: (error) => {
      setError(error instanceof Error ? error.message : 'Failed to load payments');
      setIsLoading(false);
    },
    onSettled: () => {
      setIsLoading(false);
    },
  });
}

/**
 * Hook to fetch single payment
 */
export function usePaymentById(paymentId: string | null, enabled = true) {
  return useQuery({
    queryKey: ['payments', paymentId],
    queryFn: () => {
      if (!paymentId) throw new Error('Payment ID is required');
      return paymentService.getPayment(paymentId);
    },
    enabled: enabled && !!paymentId,
  });
}

/**
 * Hook to create payment
 */
export function useCreatePayment() {
  const queryClient = useQueryClient();
  const { addPayment, setIsLoading, setError } = usePaymentStore();

  return useMutation({
    mutationFn: (payload: CreatePaymentPayload) =>
      paymentService.createPayment(payload),
    onMutate: () => {
      setIsLoading(true);
    },
    onSuccess: (data) => {
      addPayment(data);
      queryClient.invalidateQueries({ queryKey: ['payments'] });
      setError(null);
    },
    onError: (error) => {
      setError(error instanceof Error ? error.message : 'Failed to create payment');
    },
    onSettled: () => {
      setIsLoading(false);
    },
  });
}

/**
 * Hook to refund payment
 */
export function useRefundPayment() {
  const queryClient = useQueryClient();
  const { updatePayment } = usePaymentStore();

  return useMutation({
    mutationFn: (payload: RefundPayload) =>
      paymentService.refundPayment(payload),
    onSuccess: (data) => {
      updatePayment(data.id, data);
      queryClient.invalidateQueries({ queryKey: ['payments'] });
    },
  });
}

/**
 * Hook to fetch payment methods
 */
export function usePaymentMethods() {
  const queryClient = useQueryClient();
  const { setPaymentMethods, setIsLoading, setError } = usePaymentStore();

  return useQuery({
    queryKey: ['payment-methods'],
    queryFn: () => paymentService.getPaymentMethods(),
    onSuccess: (data) => {
      setPaymentMethods(data);
      setIsLoading(false);
      setError(null);
    },
    onError: (error) => {
      setError(error instanceof Error ? error.message : 'Failed to load payment methods');
      setIsLoading(false);
    },
    onSettled: () => {
      setIsLoading(false);
    },
  });
}

/**
 * Hook to create payment method
 */
export function useCreatePaymentMethod() {
  const queryClient = useQueryClient();
  const { addPaymentMethod } = usePaymentStore();

  return useMutation({
    mutationFn: (payload: CreatePaymentMethodPayload) =>
      paymentService.createPaymentMethod(payload),
    onSuccess: (data) => {
      addPaymentMethod(data);
      queryClient.invalidateQueries({ queryKey: ['payment-methods'] });
    },
  });
}

/**
 * Hook to delete payment method
 */
export function useDeletePaymentMethod() {
  const queryClient = useQueryClient();
  const { removePaymentMethod } = usePaymentStore();

  return useMutation({
    mutationFn: (methodId: string) =>
      paymentService.deletePaymentMethod(methodId),
    onSuccess: (_, methodId) => {
      removePaymentMethod(methodId);
      queryClient.invalidateQueries({ queryKey: ['payment-methods'] });
    },
  });
}

/**
 * Hook to set default payment method
 */
export function useSetDefaultPaymentMethod() {
  const queryClient = useQueryClient();
  const { setDefaultPaymentMethod } = usePaymentStore();

  return useMutation({
    mutationFn: (methodId: string) =>
      paymentService.setDefaultPaymentMethod(methodId),
    onSuccess: (_, methodId) => {
      setDefaultPaymentMethod(methodId);
      queryClient.invalidateQueries({ queryKey: ['payment-methods'] });
    },
  });
}

/**
 * Hook to fetch invoices
 */
export function useInvoices(limit = 50, offset = 0) {
  const queryClient = useQueryClient();
  const { setInvoices, setIsLoading, setError } = usePaymentStore();

  return useQuery({
    queryKey: ['invoices', limit, offset],
    queryFn: () => paymentService.getInvoices(limit, offset),
    onSuccess: (data) => {
      setInvoices(data);
      setIsLoading(false);
      setError(null);
    },
    onError: (error) => {
      setError(error instanceof Error ? error.message : 'Failed to load invoices');
      setIsLoading(false);
    },
    onSettled: () => {
      setIsLoading(false);
    },
  });
}

/**
 * Hook to fetch single invoice
 */
export function useInvoiceById(invoiceId: string | null, enabled = true) {
  return useQuery({
    queryKey: ['invoices', invoiceId],
    queryFn: () => {
      if (!invoiceId) throw new Error('Invoice ID is required');
      return paymentService.getInvoice(invoiceId);
    },
    enabled: enabled && !!invoiceId,
  });
}

/**
 * Hook to fetch subscriptions
 */
export function useSubscriptions() {
  const queryClient = useQueryClient();
  const { setSubscriptions, setIsLoading, setError } = usePaymentStore();

  return useQuery({
    queryKey: ['subscriptions'],
    queryFn: () => paymentService.getSubscriptions(),
    onSuccess: (data) => {
      setSubscriptions(data);
      setIsLoading(false);
      setError(null);
    },
    onError: (error) => {
      setError(error instanceof Error ? error.message : 'Failed to load subscriptions');
      setIsLoading(false);
    },
    onSettled: () => {
      setIsLoading(false);
    },
  });
}

/**
 * Hook to create subscription
 */
export function useCreateSubscription() {
  const queryClient = useQueryClient();
  const { addSubscription } = usePaymentStore();

  return useMutation({
    mutationFn: (payload: {
      planId: string;
      paymentMethodId?: string;
      card?: CreatePaymentMethodPayload['card'];
    }) => paymentService.createSubscription(payload),
    onSuccess: (data) => {
      addSubscription(data);
      queryClient.invalidateQueries({ queryKey: ['subscriptions'] });
    },
  });
}

/**
 * Hook to cancel subscription
 */
export function useCancelSubscription() {
  const queryClient = useQueryClient();
  const { updateSubscription } = usePaymentStore();

  return useMutation({
    mutationFn: ({
      subscriptionId,
      cancelImmediately = false,
    }: {
      subscriptionId: string;
      cancelImmediately?: boolean;
    }) => paymentService.cancelSubscription(subscriptionId, cancelImmediately),
    onSuccess: (data) => {
      updateSubscription(data.id, data);
      queryClient.invalidateQueries({ queryKey: ['subscriptions'] });
    },
  });
}

