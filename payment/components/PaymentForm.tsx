/**
 * Payment Form Component
 * 
 * Form for processing payments with card input or saved payment methods.
 */

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createPaymentSchema, type CreatePaymentFormData } from '../schemas';
import { useCreatePayment, usePaymentMethods } from '../hooks/usePayment';
import type { PaymentMethod } from '../types';

interface PaymentFormProps {
  defaultAmount?: number;
  defaultCurrency?: string;
  description?: string;
  invoiceId?: string;
  onSuccess?: (payment: any) => void;
  onError?: (error: Error) => void;
  className?: string;
}

export function PaymentForm({
  defaultAmount = 0,
  defaultCurrency = 'USD',
  description,
  invoiceId,
  onSuccess,
  onError,
  className = '',
}: PaymentFormProps) {
  const [useSavedCard, setUseSavedCard] = useState(true);
  const createPaymentMutation = useCreatePayment();
  const { data: paymentMethods = [] } = usePaymentMethods();
  const savedCards = paymentMethods.filter((m) => m.type === 'card');

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<CreatePaymentFormData>({
    resolver: zodResolver(createPaymentSchema),
    defaultValues: {
      amount: defaultAmount,
      currency: defaultCurrency,
      description,
      invoiceId,
    },
  });

  const selectedPaymentMethodId = watch('paymentMethodId');
  const cardDetails = watch('card');

  const onSubmit = async (data: CreatePaymentFormData) => {
    try {
      const payment = await createPaymentMutation.mutateAsync(data);
      reset();
      onSuccess?.(payment);
    } catch (error) {
      const err = error instanceof Error ? error : new Error('Payment failed');
      onError?.(err);
    }
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const groups = cleaned.match(/.{1,4}/g) || [];
    return groups.join(' ').slice(0, 19);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`space-y-6 ${className}`}>
      {/* Amount */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Amount
        </label>
        <div className="flex gap-2">
          <select
            {...register('currency')}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
          </select>
          <input
            type="number"
            step="0.01"
            {...register('amount', { valueAsNumber: true })}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0.00"
          />
        </div>
        {errors.amount && (
          <p className="mt-1 text-sm text-red-600">{errors.amount.message}</p>
        )}
      </div>

      {/* Description */}
      {!description && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <input
            {...register('description')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Payment description"
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
          )}
        </div>
      )}

      {/* Payment Method Selection */}
      {savedCards.length > 0 && (
        <div>
          <label className="flex items-center gap-2 mb-2">
            <input
              type="checkbox"
              checked={useSavedCard}
              onChange={(e) => setUseSavedCard(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm font-medium text-gray-700">
              Use saved card
            </span>
          </label>
        </div>
      )}

      {/* Saved Cards */}
      {useSavedCard && savedCards.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select Card
          </label>
          <select
            {...register('paymentMethodId')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select a card</option>
            {savedCards.map((card) => (
              <option key={card.id} value={card.id}>
                {card.brand?.toUpperCase()} •••• {card.last4} (Expires{' '}
                {card.expiryMonth}/{card.expiryYear})
                {card.isDefault && ' - Default'}
              </option>
            ))}
          </select>
          {errors.paymentMethodId && (
            <p className="mt-1 text-sm text-red-600">
              {errors.paymentMethodId.message}
            </p>
          )}
        </div>
      )}

      {/* Card Input (if not using saved card) */}
      {(!useSavedCard || savedCards.length === 0) && (
        <div className="space-y-4 border border-gray-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900">Card Details</h3>

          {/* Card Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Card Number
            </label>
            <input
              {...register('card.number')}
              type="text"
              maxLength={19}
              placeholder="1234 5678 9012 3456"
              onChange={(e) => {
                e.target.value = formatCardNumber(e.target.value);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.card?.number && (
              <p className="mt-1 text-sm text-red-600">
                {errors.card.number.message}
              </p>
            )}
          </div>

          {/* Cardholder Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cardholder Name
            </label>
            <input
              {...register('card.name')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="John Doe"
            />
            {errors.card?.name && (
              <p className="mt-1 text-sm text-red-600">
                {errors.card.name.message}
              </p>
            )}
          </div>

          {/* Expiry and CVV */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Expiry Date
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  {...register('card.expiryMonth', { valueAsNumber: true })}
                  type="number"
                  min="1"
                  max="12"
                  placeholder="MM"
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  {...register('card.expiryYear', { valueAsNumber: true })}
                  type="number"
                  min={new Date().getFullYear()}
                  placeholder="YYYY"
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              {(errors.card?.expiryMonth || errors.card?.expiryYear) && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.card.expiryMonth?.message ||
                    errors.card.expiryYear?.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CVV
              </label>
              <input
                {...register('card.cvv')}
                type="text"
                maxLength={4}
                placeholder="123"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.card?.cvv && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.card.cvv.message}
                </p>
              )}
            </div>
          </div>

          {/* Save Card Option */}
          {savedCards.length === 0 && (
            <div>
              <label className="flex items-center gap-2">
                <input
                  {...register('card.saveCard')}
                  type="checkbox"
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Save card for future use</span>
              </label>
            </div>
          )}
        </div>
      )}

      {/* Error Display */}
      {createPaymentMutation.isError && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-800">
            {createPaymentMutation.error instanceof Error
              ? createPaymentMutation.error.message
              : 'Payment failed. Please try again.'}
          </p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={createPaymentMutation.isPending}
        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {createPaymentMutation.isPending ? 'Processing...' : 'Pay Now'}
      </button>
    </form>
  );
}

