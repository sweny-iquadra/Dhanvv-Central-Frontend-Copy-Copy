import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { paymentsData, paymentMethods, paymentStatuses, paymentCategories } from '../data/paymentsData';
import { Search, Download, Shield, CreditCard, DollarSign, TrendingUp } from 'lucide-react';

const Payments = () => {
  const { user, hasAccess } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMethod, setFilterMethod] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');

  const filteredPayments = paymentsData.filter(payment => {
    const matchesSearch = 
      payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.paidBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesMethod = filterMethod === 'All' || payment.paymentMethod === filterMethod;
    const matchesStatus = filterStatus === 'All' || payment.status === filterStatus;
    const matchesCategory = filterCategory === 'All' || payment.category === filterCategory;
    
    return matchesSearch && matchesMethod && matchesStatus && matchesCategory;
  });

  const totalRevenue = paymentsData
    .filter(p => p.status === 'Completed')
    .reduce((sum, p) => sum + p.amount, 0);
  
  const pendingAmount = paymentsData
    .filter(p => p.status === 'Pending')
    .reduce((sum, p) => sum + p.amount, 0);
  
  const failedCount = paymentsData.filter(p => p.status === 'Failed').length;

  const handleExport = () => {
    const csvContent = [
      ['Transaction ID', 'Date', 'Amount', 'Payment Method', 'Status', 'Category', 'Description', 'Paid By', 'Invoice #'].join(','),
      ...filteredPayments.map(payment => [
        payment.transactionId,
        payment.date,
        payment.amount,
        payment.paymentMethod,
        payment.status,
        payment.category,
        `"${payment.description}"`,
        payment.paidBy,
        payment.invoiceNumber
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `payments_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  if (!hasAccess('payments')) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center card-modern p-8">
          <Shield className="w-16 h-16 text-violet-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-700 to-purple-600 bg-clip-text text-transparent mb-2">Access Denied</h2>
          <p className="text-gray-700">You don't have permission to access Payments.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-700 via-purple-600 to-indigo-700 bg-clip-text text-transparent">Payments & Transactions</h1>
          <p className="text-gray-600 mt-1">Monitor financial transactions and subscription payments</p>
        </div>
        <button
          onClick={handleExport}
          className="btn-primary flex items-center space-x-2"
        >
          <Download className="w-5 h-5" />
          <span>Export CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-modern group hover:shadow-xl transition-all duration-300">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Revenue</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent mt-2">
                  ${totalRevenue.toLocaleString()}
                </p>
              </div>
              <div className="bg-emerald-50 p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                <DollarSign className="w-8 h-8 text-emerald-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="card-modern group hover:shadow-xl transition-all duration-300">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Pending Payments</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mt-2">
                  ${pendingAmount.toLocaleString()}
                </p>
              </div>
              <div className="bg-amber-50 p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-8 h-8 text-amber-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="card-modern group hover:shadow-xl transition-all duration-300">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Failed Transactions</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent mt-2">
                  {failedCount}
                </p>
              </div>
              <div className="bg-red-50 p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                <CreditCard className="w-8 h-8 text-red-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card-modern">
        <div className="p-6 border-b border-slate-100">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-violet-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-violet-50/50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-sm w-full"
              />
            </div>
            <select
              value={filterMethod}
              onChange={(e) => setFilterMethod(e.target.value)}
              className="px-4 py-2.5 bg-violet-50/50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-sm"
            >
              <option value="All">All Methods</option>
              {paymentMethods.map(method => (
                <option key={method} value={method}>{method}</option>
              ))}
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2.5 bg-violet-50/50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-sm"
            >
              <option value="All">All Statuses</option>
              {paymentStatuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2.5 bg-violet-50/50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-sm"
            >
              <option value="All">All Categories</option>
              {paymentCategories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-violet-50 to-indigo-50 border-b border-slate-200">
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Transaction ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Method</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Description</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Paid By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-violet-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-bold text-violet-700">{payment.transactionId}</div>
                      <div className="text-xs text-gray-500">{payment.invoiceNumber}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800">{payment.date}</td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-gray-900">${payment.amount.toLocaleString()}</span>
                    <span className="text-xs text-gray-500 ml-1">{payment.currency}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <CreditCard className="w-4 h-4 text-violet-600" />
                      <span className="text-sm text-gray-800">{payment.paymentMethod}</span>
                      {payment.cardLast4 && (
                        <span className="text-xs text-gray-500">****{payment.cardLast4}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      payment.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                      payment.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                      payment.status === 'Failed' ? 'bg-red-100 text-red-800' :
                      payment.status === 'Refunded' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-100 text-violet-800">
                      {payment.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 max-w-xs truncate">
                    {payment.description}
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{payment.paidBy}</div>
                      <div className="text-xs text-gray-500">{payment.section}</div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredPayments.length === 0 && (
            <div className="text-center py-12">
              <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">No transactions found</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-slate-100 bg-violet-50/30">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div>
              Showing <span className="font-bold text-violet-700">{filteredPayments.length}</span> of <span className="font-bold text-violet-700">{paymentsData.length}</span> transactions
            </div>
            <div className="text-right">
              <span className="font-bold text-emerald-700">Total: ${filteredPayments.filter(p => p.status === 'Completed').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payments;
