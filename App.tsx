import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import SendMoneyFlow from './components/SendMoneyFlow';
import LoginScreen from './components/LoginScreen';
import ReceiveMoneyScreen from './components/ReceiveMoneyScreen';
import LinkBankFlow from './components/LinkBankFlow';
import WithdrawMoneyFlow from './components/WithdrawMoneyFlow';
import type { Bank, Transaction, TransactionData } from './types';

const MOCK_INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx1',
    type: 'received',
    contact: { id: '2', name: 'John Smith', avatarUrl: 'https://picsum.photos/id/238/200/200', handle: '@johnsmith' },
    amount: 150.00,
    date: '2024-07-20',
    note: 'For the concert tickets',
  },
  {
    id: 'tx2',
    type: 'sent',
    contact: { id: '3', name: 'Alex Ray', avatarUrl: 'https://picsum.photos/id/239/200/200', handle: '+1234567890' },
    amount: 75.50,
    date: '2024-07-18',
    note: 'Dinner last week',
  },
];

interface User {
  name: string;
  avatarUrl: string;
}

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'dashboard' | 'send' | 'receive' | 'linkBank' | 'withdraw'>('dashboard');
  const [balance, setBalance] = useState<number>(2540.75);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_INITIAL_TRANSACTIONS);
  const [linkedBanks, setLinkedBanks] = useState<Bank[]>([]);

  const handleLogin = () => {
    setUser({
        name: 'Satoshi Nakamoto',
        avatarUrl: `https://i.pravatar.cc/150?u=satoshi`
    });
  };

  const handleLogout = () => {
    setUser(null);
    setView('dashboard');
  };

  const handleSendClick = () => setView('send');
  const handleReceiveClick = () => setView('receive');
  const handleLinkBankClick = () => setView('linkBank');
  const handleWithdrawClick = () => setView('withdraw');
  const handleBackToDashboard = () => setView('dashboard');
  
  const handleFinishSend = useCallback((newTransactionData: TransactionData) => {
    if (newTransactionData.recipient) {
      const newTransaction: Transaction = {
        id: `tx${Date.now()}`,
        type: 'sent',
        contact: newTransactionData.recipient,
        amount: newTransactionData.amount,
        date: new Date().toISOString().split('T')[0],
        note: newTransactionData.note,
      };

      setTransactions(prev => [newTransaction, ...prev]);
      setBalance(prev => prev - newTransactionData.amount);
    }
  }, []);
  
  const handleBankLinked = useCallback((bank: Bank) => {
    setLinkedBanks(prev => {
        if (prev.find(b => b.id === bank.id)) {
            return prev; // Avoid duplicates
        }
        return [...prev, bank];
    });
    setView('dashboard');
  }, []);

  const handleFinishWithdraw = useCallback((amount: number, bank: Bank) => {
    const bankAsContact = {
      id: bank.id,
      name: bank.name,
      // Generate a simple avatar from the bank's initials
      avatarUrl: `https://ui-avatars.com/api/?name=${bank.name.split(' ').map(n => n[0]).join('')}&background=6366f1&color=fff&size=128`,
      handle: 'Bank Withdrawal',
    };

    const newTransaction: Transaction = {
      id: `tx-wd-${Date.now()}`,
      type: 'sent',
      contact: bankAsContact,
      amount: amount,
      date: new Date().toISOString().split('T')[0],
      note: 'Withdrawal to bank',
    };
    setTransactions(prev => [newTransaction, ...prev]);
    setBalance(prev => prev - amount);
  }, []);

  const renderContent = () => {
    switch(view) {
        case 'send':
            return <SendMoneyFlow onFinish={handleFinishSend} onCancel={handleBackToDashboard} />;
        case 'receive':
            return <ReceiveMoneyScreen user={user!} onDone={handleBackToDashboard} />;
        case 'linkBank':
            return <LinkBankFlow onBankLinked={handleBankLinked} onCancel={handleBackToDashboard} />;
        case 'withdraw':
            return <WithdrawMoneyFlow balance={balance} linkedBanks={linkedBanks} onFinish={handleFinishWithdraw} onCancel={handleBackToDashboard} />;
        case 'dashboard':
        default:
            return <Dashboard 
                        balance={balance} 
                        transactions={transactions} 
                        linkedBanks={linkedBanks}
                        onSendClick={handleSendClick} 
                        onReceiveClick={handleReceiveClick}
                        onWithdrawClick={handleWithdrawClick}
                        onLinkBankClick={handleLinkBankClick} />;
    }
  }

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header user={user} onLogout={handleLogout} />
      <main className="container mx-auto max-w-4xl">
        {renderContent()}
      </main>
      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-in-out;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fadeInDown 0.2s ease-in-out;
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default App;