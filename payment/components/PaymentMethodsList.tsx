/**
 * Payment Methods List Component
 * 
 * Displays and manages saved payment methods.
 */

import { useState } from 'react';
import { usePaymentMethods, useDeletePaymentMethod, useSetDefaultPaymentMethod } from '../hooks/usePayment';
import type { PaymentMethod } from '../types';

interface PaymentMethodsListProps {
  onSelect?: (method: PaymentMethod) => void;
  className?: string;
}

export function PaymentMethodsList({
  onSelect,
  className = '',
}: PaymentMethodsListProps) {
  const { data: paymentMethods = [], isLoading } = usePaymentMethods();
  const deleteMutation = useDeletePaymentMethod();
  const setDefaultMutation = useSetDefaultPaymentMethod();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (methodId: string) => {
    if (!confirm('Are you sure you want to delete this payment method?')) {
      return;
    }
    setDeletingId(methodId);
    try {
      await deleteMutation.mutateAsync(methodId);
    } catch (error) {
      console.error('Failed to delete payment method:', error);
    } finally {
      setDeletingId(null);
    }
  };

  const handleSetDefault = async (methodId: string) => {
    try {
      await setDefaultMutation.mutateAsync(methodId);
    } catch (error) {
      console.error('Failed to set default payment method:', error);
    }
  };

  const getCardBrandIcon = (brand?: string) => {
    const brandLower = brand?.toLowerCase() || '';
    if (brandLower.includes('visa')) return '💳';
    if (brandLower.includes('master')) return '💳';
    if (brandLower.includes('amex')) return '💳';
    return '💳';
  };

  if (isLoading) {
    return (
      <div className={`${className}`}>
        <div className="text-center py-8 text-gray-500">Loading payment methods...</div>
      </div>
    );
  }

  if (paymentMethods.length === 0) {
    return (
      <div className={`${className}`}>
        <div className="text-center py-8 text-gray-500">
          <p>No saved payment methods</p>
          <p className="text-sm mt-2">Add a payment method to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {paymentMethods.map((method) => (
        <div
          key={method.id}
          className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              {method.type === 'card' && (
                <>
                  <div className="text-3xl">{getCardBrandIcon(method.brand)}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">
                        {method.brand?.toUpperCase() || 'Card'} •••• {method.last4}
                      </span>
                      {method.isDefault && (
                        <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">
                      Expires {method.expiryMonth}/{method.expiryYear}
                    </p>
                  </div>
                </>
              )}

              {method.type === 'paypal' && (
                <>
                  <div className="text-3xl">📧</div>
                  <div>
                    <span className="font-medium text-gray-900">PayPal</span>
                    <p className="text-sm text-gray-500">{method.label}</p>
                  </div>
                </>
              )}

              {method.type === 'bank_transfer' && (
                <>
                  <div className="text-3xl">🏦</div>
                  <div>
                    <span className="font-medium text-gray-900">Bank Transfer</span>
                    <p className="text-sm text-gray-500">{method.label}</p>
                  </div>
                </>
              )}
            </div>

            <div className="flex gap-2">
              {!method.isDefault && method.type === 'card' && (
                <button
                  onClick={() => handleSetDefault(method.id)}
                  disabled={setDefaultMutation.isPending}
                  className="px-3 py-1 text-sm text-blue-600 hover:text-blue-800 disabled:opacity-50"
                >
                  Set Default
                </button>
              )}
              {onSelect && (
                <button
                  onClick={() => onSelect(method)}
                  className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Select
                </button>
              )}
              <button
                onClick={() => handleDelete(method.id)}
                disabled={deletingId === method.id || deleteMutation.isPending}
                className="px-3 py-1 text-sm text-red-600 hover:text-red-800 disabled:opacity-50"
              >
                {deletingId === method.id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

