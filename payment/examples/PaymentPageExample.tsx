/**
 * Example: Complete Payment Page
 * 
 * This shows how to use payment components together.
 */

import { useState } from 'react';
import { PaymentForm, PaymentHistory, PaymentMethodsList } from '../components';
import { usePayment } from '../hooks/usePayment';

export function PaymentPageExample() {
  const [activeTab, setActiveTab] = useState<'pay' | 'history' | 'methods'>('pay');
  const { paymentMethods } = usePayment();

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Payments</h1>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="flex gap-4">
            {(['pay', 'history', 'methods'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 font-medium border-b-2 transition-colors capitalize ${
                  activeTab === tab
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {activeTab === 'pay' && (
            <div className="max-w-md mx-auto">
              <h2 className="text-xl font-semibold mb-4">Make a Payment</h2>
              <PaymentForm
                onSuccess={(payment) => {
                  alert(`Payment successful! ID: ${payment.id}`);
                  setActiveTab('history');
                }}
                onError={(error) => {
                  alert(`Payment failed: ${error.message}`);
                }}
              />
            </div>
          )}

          {activeTab === 'history' && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Payment History</h2>
              <PaymentHistory />
            </div>
          )}

          {activeTab === 'methods' && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Payment Methods</h2>
              <PaymentMethodsList />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Example: Simple Payment Form
 */
export function SimplePaymentFormExample() {
  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-xl font-semibold mb-4">Checkout</h2>
      <PaymentForm
        defaultAmount={99.99}
        defaultCurrency="USD"
        description="Premium Plan"
        onSuccess={(payment) => {
          console.log('Payment successful:', payment);
          window.location.href = '/success';
        }}
      />
    </div>
  );
}

