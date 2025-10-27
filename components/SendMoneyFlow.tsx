
import React, { useState, useCallback } from 'react';
import type { Contact, TransactionData } from '../types';
import { ArrowLeftIcon, CheckCircleIcon, SpinnerIcon } from './icons';

// The recipient is now fixed as per the user's request.
const FIXED_RECIPIENT: Contact = {
  id: 'fixed-0718451101',
  name: 'PesaPal Fund',
  avatarUrl: `https://ui-avatars.com/api/?name=PF&background=0ea5e9&color=fff&size=128`,
  handle: '0718451101',
};

interface SendMoneyFlowProps {
  onFinish: (newTransaction: TransactionData) => void;
  onCancel: () => void;
}

const SendMoneyFlow: React.FC<SendMoneyFlowProps> = ({ onFinish, onCancel }) => {
  const [step, setStep] = useState<'form' | 'confirm' | 'sending' | 'success'>('form');
  const [transactionData, setTransactionData] = useState<TransactionData>({
    recipient: FIXED_RECIPIENT, // Recipient is pre-filled and cannot be changed.
    amount: 0,
    note: ''
  });

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow empty string or a valid number format
    if (value === '' || /^\d*\.?\d{0,2}$/.test(value)) {
      setTransactionData(prev => ({ ...prev, amount: parseFloat(value) || 0 }));
    }
  };

  const handleNext = () => {
    if (transactionData.recipient && transactionData.amount > 0) {
      setStep('confirm');
    }
  };
  
  const handleSend = useCallback(() => {
    setStep('sending');
    setTimeout(() => {
        onFinish(transactionData);
        setStep('success');
    }, 2000); // Simulate network delay
  }, [transactionData, onFinish]);

  const renderForm = () => (
    <>
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
        <div className="flex items-center p-3 rounded-lg bg-gray-100 border border-gray-200">
            <img src={FIXED_RECIPIENT.avatarUrl} alt={FIXED_RECIPIENT.name} className="w-10 h-10 rounded-full mr-3" />
            <div>
              <p className="font-semibold text-gray-800">{FIXED_RECIPIENT.name}</p>
              <p className="text-sm text-gray-500">{FIXED_RECIPIENT.handle}</p>
            </div>
        </div>
      </div>
      
      <div className="mt-6">
        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
        <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-500 text-2xl">$</span>
            <input
            id="amount"
            type="text"
            value={transactionData.amount || ''}
            onChange={handleAmountChange}
            placeholder="0.00"
            className="w-full pl-10 pr-4 py-3 text-3xl font-bold border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
            />
        </div>
      </div>
      <div className="mt-6">
        <label htmlFor="note" className="block text-sm font-medium text-gray-700 mb-2">Note (Optional)</label>
        <input
          id="note"
          type="text"
          value={transactionData.note}
          onChange={(e) => setTransactionData(prev => ({ ...prev, note: e.target.value }))}
          placeholder="What's this for?"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
        />
      </div>
      <button 
        onClick={handleNext}
        disabled={!transactionData.recipient || transactionData.amount <= 0}
        className="mt-8 w-full bg-primary text-white font-bold py-4 px-4 rounded-lg text-lg hover:bg-primary-dark transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed">
        Continue
      </button>
    </>
  );

  const renderConfirmation = () => (
    <div className="text-center">
        <p className="text-gray-600">You are sending</p>
        <p className="text-6xl font-bold text-primary-dark my-4">${transactionData.amount.toFixed(2)}</p>
        <p className="text-gray-600">to</p>
        <div className="mt-4 flex flex-col items-center">
             <img src={transactionData.recipient?.avatarUrl} alt={transactionData.recipient?.name} className="w-16 h-16 rounded-full" />
             <p className="font-bold text-xl mt-2">{transactionData.recipient?.name}</p>
             <p className="text-gray-500">{transactionData.recipient?.handle}</p>
        </div>
        {transactionData.note && <p className="mt-4 bg-gray-100 p-3 rounded-lg text-gray-700">Note: "{transactionData.note}"</p>}
        <p className="text-xs text-gray-500 mt-6 px-4">
            All transactions are final. By clicking 'Confirm & Send', you agree to our no-refund policy.
        </p>
        <button 
            onClick={handleSend}
            className="mt-2 w-full bg-primary text-white font-bold py-4 px-4 rounded-lg text-lg hover:bg-primary-dark transition-colors">
            Confirm & Send
        </button>
    </div>
  );

  const renderSending = () => (
    <div className="flex flex-col items-center justify-center h-64">
        <SpinnerIcon className="w-16 h-16 text-primary" />
        <p className="mt-4 text-xl text-gray-600">Sending...</p>
    </div>
  );

  const renderSuccess = () => (
    <div className="text-center">
        <CheckCircleIcon className="w-24 h-24 text-primary mx-auto" />
        <h2 className="text-3xl font-bold text-gray-800 mt-4">Success!</h2>
        <p className="text-lg text-gray-600 mt-2">
            You sent ${transactionData.amount.toFixed(2)} to {transactionData.recipient?.name}.
        </p>
        <button onClick={onCancel} className="mt-8 w-full bg-secondary text-white font-bold py-4 px-4 rounded-lg text-lg hover:bg-secondary-dark transition-colors">
            Done
        </button>
    </div>
  );
  
  return (
    <div className="p-4 md:p-6 bg-white rounded-2xl shadow-lg max-w-lg mx-auto my-8 animate-fade-in-up">
        <div className="flex items-center mb-6">
            {step !== 'success' && (
                <button onClick={step === 'form' ? onCancel : () => setStep('form')} className="p-2 rounded-full hover:bg-gray-100 mr-4">
                    <ArrowLeftIcon />
                </button>
            )}
            <h2 className="text-2xl font-bold text-gray-800">
                {step === 'form' && 'Send Money'}
                {step === 'confirm' && 'Review Payment'}
                {step === 'sending' && 'Processing'}
                {step === 'success' && 'Payment Sent'}
            </h2>
        </div>
        {step === 'form' && renderForm()}
        {step === 'confirm' && renderConfirmation()}
        {step === 'sending' && renderSending()}
        {step === 'success' && renderSuccess()}
    </div>
  );
};

export default SendMoneyFlow;