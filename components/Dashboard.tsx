import React, { useState } from 'react';
import type { Bank, Transaction } from '../types';
import { ArrowDownTrayIcon, BanknotesIcon, PlusCircleIcon, QrCodeIcon, SendIcon, XCircleIcon } from './icons';

interface DashboardProps {
  balance: number;
  transactions: Transaction[];
  linkedBanks: Bank[];
  onSendClick: () => void;
  onReceiveClick: () => void;
  onWithdrawClick: () => void;
  onLinkBankClick: () => void;
}

const TransactionItem: React.FC<{ transaction: Transaction }> = ({ transaction }) => (
  <li className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
    <div className="flex items-center space-x-4">
      <div className="w-12 h-12 rounded-full bg-secondary-light flex-shrink-0 flex items-center justify-center">
        <img src={transaction.contact.avatarUrl} alt={transaction.contact.name} className="w-full h-full rounded-full object-cover" />
      </div>
      <div>
        <p className="font-semibold text-gray-800">{transaction.type === 'sent' ? `Sent to ${transaction.contact.name}` : `Received from ${transaction.contact.name}`}</p>
        <p className="text-sm text-gray-500">{new Date(transaction.date).toLocaleDateString()}</p>
      </div>
    </div>
    <p className={`font-bold text-lg ${transaction.type === 'sent' ? 'text-red-500' : 'text-green-500'}`}>
      {transaction.type === 'sent' ? '-' : '+'}
      ${transaction.amount.toFixed(2)}
    </p>
  </li>
);

const LinkedBankItem: React.FC<{ bank: Bank }> = ({ bank }) => (
    <li className="flex items-center p-3">
        <div className="w-10 h-10 rounded-full bg-gray-100 flex-shrink-0 flex items-center justify-center mr-4">
            <bank.logo className="w-8 h-8" />
        </div>
        <p className="font-semibold text-gray-800">{bank.name}</p>
    </li>
);

const Dashboard: React.FC<DashboardProps> = ({ balance, transactions, linkedBanks, onSendClick, onReceiveClick, onWithdrawClick, onLinkBankClick }) => {
  const [filterType, setFilterType] = useState<'all' | 'sent' | 'received'>('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleClearFilters = () => {
    setFilterType('all');
    setStartDate('');
    setEndDate('');
  };

  const filteredTransactions = transactions.filter(tx => {
    if (filterType !== 'all' && tx.type !== filterType) {
      return false;
    }
    const txDate = new Date(tx.date);
    if (startDate && txDate < new Date(startDate)) {
      return false;
    }
    if (endDate) {
      const endOfDay = new Date(endDate);
      endOfDay.setHours(23, 59, 59, 999);
      if (txDate > endOfDay) {
        return false;
      }
    }
    return true;
  });

  const areFiltersActive = filterType !== 'all' || startDate !== '' || endDate !== '';
  
  return (
    <div className="p-4 md:p-6 space-y-8 animate-fade-in">
      <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
        <p className="text-gray-500 text-lg">Your Balance</p>
        <p className="text-5xl font-bold text-primary-dark tracking-tight my-2">
          ${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </p>
        <div className="mt-6 flex flex-col md:flex-row items-center justify-center gap-4">
            <button
            onClick={onSendClick}
            className="w-full md:w-auto inline-flex items-center justify-center space-x-2 bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-offset-2"
            >
            <SendIcon className="w-6 h-6" />
            <span>Send</span>
            </button>
            <button
            onClick={onReceiveClick}
            className="w-full md:w-auto inline-flex items-center justify-center space-x-2 bg-secondary hover:bg-secondary-dark text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-secondary-light focus:ring-offset-2"
            >
            <QrCodeIcon className="w-6 h-6" />
            <span>Receive</span>
            </button>
            <button
            onClick={onWithdrawClick}
            className="w-full md:w-auto inline-flex items-center justify-center space-x-2 bg-gray-700 hover:bg-gray-900 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
            >
            <ArrowDownTrayIcon className="w-6 h-6" />
            <span>Withdraw</span>
            </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Activity</h2>
        
        {/* Filters Section */}
        <div className="mb-4 flex flex-wrap items-end gap-x-4 gap-y-2 p-3 bg-gray-50 rounded-lg border">
            <div className="flex-shrink-0">
                <label className="block text-xs font-medium text-gray-500">Type</label>
                <div className="isolate inline-flex rounded-md shadow-sm mt-1">
                    <button onClick={() => setFilterType('all')} className={`relative inline-flex items-center rounded-l-md px-3 py-2 text-sm font-semibold ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-10 ${filterType === 'all' ? 'bg-primary text-white' : 'bg-white text-gray-900'}`}>All</button>
                    <button onClick={() => setFilterType('sent')} className={`relative -ml-px inline-flex items-center px-3 py-2 text-sm font-semibold ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-10 ${filterType === 'sent' ? 'bg-primary text-white' : 'bg-white text-gray-900'}`}>Sent</button>
                    <button onClick={() => setFilterType('received')} className={`relative -ml-px inline-flex items-center rounded-r-md px-3 py-2 text-sm font-semibold ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-10 ${filterType === 'received' ? 'bg-primary text-white' : 'bg-white text-gray-900'}`}>Received</button>
                </div>
            </div>

            <div className="flex-grow min-w-[200px]">
                <label className="block text-xs font-medium text-gray-500">Date from</label>
                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm"/>
            </div>
            
            <div className="flex-grow min-w-[200px]">
                <label className="block text-xs font-medium text-gray-500">Date to</label>
                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm"/>
            </div>

            {areFiltersActive && (
                 <button onClick={handleClearFilters} className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary-dark">
                    <XCircleIcon className="w-5 h-5 mr-1" /> Clear
                </button>
            )}
        </div>

        {filteredTransactions.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {filteredTransactions.map(tx => (
              <TransactionItem key={tx.id} transaction={tx} />
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-center py-8">
            {transactions.length > 0 ? 'No transactions match your filters.' : 'No recent transactions.'}
          </p>
        )}
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Linked Banks</h2>
        {linkedBanks.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {linkedBanks.map(bank => (
              <LinkedBankItem key={bank.id} bank={bank} />
            ))}
          </ul>
        ) : (
          <div className="text-center py-8">
            <BanknotesIcon className="w-16 h-16 mx-auto text-gray-300" />
            <p className="text-gray-500 mt-4 mb-6">No banks linked yet. Connect an account to add funds.</p>
            <button
                onClick={onLinkBankClick}
                className="inline-flex items-center justify-center space-x-2 bg-secondary hover:bg-secondary-dark text-white font-bold py-3 px-6 rounded-full text-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-secondary-light focus:ring-offset-2"
            >
                <PlusCircleIcon className="w-6 h-6" />
                <span>Link a Bank Account</span>
            </button>
          </div>
        )}
      </div>

    </div>
  );
};

export default Dashboard;