import React, { useState, useEffect } from 'react';
import { patientAPI } from '../../services/api';

const Receipts = () => {
  const [receipts, setReceipts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReceipts();
  }, []);

  const fetchReceipts = async () => {
    try {
      // Mock data for now
      setReceipts([
        {
          id: 1,
          receipt_number: 'RCP-2024-001',
          date: '2024-01-25',
          amount: 150.00,
          service: 'Consultation with Dr. Hakim Yohannes',
          payment_method: 'Credit Card',
          status: 'paid',
          items: [
            { description: 'Doctor Consultation', amount: 100.00 },
            { description: 'Prescription Fee', amount: 25.00 },
            { description: 'Service Charge', amount: 25.00 }
          ]
        },
        {
          id: 2,
          receipt_number: 'RCP-2024-002',
          date: '2024-01-20',
          amount: 75.00,
          service: 'Laboratory Tests',
          payment_method: 'Cash',
          status: 'paid',
          items: [
            { description: 'Blood Test', amount: 50.00 },
            { description: 'Urine Test', amount: 25.00 }
          ]
        },
        {
          id: 3,
          receipt_number: 'RCP-2024-003',
          date: '2024-01-15',
          amount: 200.00,
          service: 'Emergency Consultation',
          payment_method: 'Insurance',
          status: 'paid',
          items: [
            { description: 'Emergency Consultation', amount: 150.00 },
            { description: 'Medication', amount: 50.00 }
          ]
        }
      ]);
    } catch (error) {
      console.error('Error fetching receipts:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadReceipt = (receipt) => {
    // Mock download functionality
    const receiptContent = `
PATIENT RECORD MANAGEMENT SYSTEM
Receipt #${receipt.receipt_number}
Date: ${new Date(receipt.date).toLocaleDateString()}
Service: ${receipt.service}
Payment Method: ${receipt.payment_method}

ITEMS:
${receipt.items.map(item => `${item.description}: $${item.amount.toFixed(2)}`).join('\n')}

TOTAL: $${receipt.amount.toFixed(2)}
Status: ${receipt.status.toUpperCase()}

Thank you for choosing our services!
    `;

    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${receipt.receipt_number}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center">Loading receipts...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Payment Receipts</h2>
          <p className="text-sm text-gray-600">Download and manage your payment receipts</p>
        </div>

        <div className="p-6">
          {receipts.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No receipts found.</p>
          ) : (
            <div className="space-y-6">
              {receipts.map((receipt) => (
                <div key={receipt.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">
                        Receipt #{receipt.receipt_number}
                      </h3>
                      <p className="text-sm text-gray-600">{receipt.service}</p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(receipt.status)}`}>
                        {receipt.status}
                      </span>
                      <p className="text-sm text-gray-500 mt-1">
                        {new Date(receipt.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Receipt Details */}
                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Payment Method</p>
                        <p className="text-sm text-gray-600">{receipt.payment_method}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Total Amount</p>
                        <p className="text-lg font-bold text-green-600">${receipt.amount.toFixed(2)}</p>
                      </div>
                    </div>

                    {/* Items Breakdown */}
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-2">Items</p>
                      <div className="space-y-2">
                        {receipt.items.map((item, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span className="text-gray-700">{item.description}</span>
                            <span className="text-gray-900 font-medium">${item.amount.toFixed(2)}</span>
                          </div>
                        ))}
                        <div className="border-t pt-2 mt-2">
                          <div className="flex justify-between text-sm font-bold">
                            <span>Total</span>
                            <span>${receipt.amount.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3">
                    <button
                      onClick={() => downloadReceipt(receipt)}
                      className="px-4 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors flex items-center"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download Receipt
                    </button>
                    <button className="px-4 py-2 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition-colors flex items-center">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H9.414a1 1 0 01-.707-.293l-2-2A1 1 0 005.586 6H4a2 2 0 00-2 2v4a2 2 0 002 2h2m3 4h6m-6 0l3-3m-3 3l3 3" />
                      </svg>
                      Email Receipt
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Receipt Summary */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Payment Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-medium text-green-900 mb-2">Total Paid</h4>
            <p className="text-2xl font-bold text-green-600">
              ${receipts.reduce((total, r) => total + r.amount, 0).toFixed(2)}
            </p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Total Receipts</h4>
            <p className="text-2xl font-bold text-blue-600">{receipts.length}</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="font-medium text-purple-900 mb-2">This Month</h4>
            <p className="text-2xl font-bold text-purple-600">
              ${receipts
                .filter(r => new Date(r.date).getMonth() === new Date().getMonth())
                .reduce((total, r) => total + r.amount, 0)
                .toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Receipts;