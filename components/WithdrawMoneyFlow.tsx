import React, { useState, useCallback } from 'react';
import type { Bank } from '../types';
import { ArrowLeftIcon, CheckCircleIcon, SpinnerIcon } from './icons';

interface WithdrawMoneyFlowProps {
  balance: number;
  linkedBanks: Bank[];
  onFinish: (amount: number, bank: Bank) => void;
  onCancel: () => void;
}

const WithdrawMoneyFlow: React.FC<WithdrawMoneyFlowProps> = ({ balance, linkedBanks, onFinish, onCancel }) => {
  const [step, setStep] = useState<'form' | 'confirm' | 'sending' | 'success'>('form');
  const [amount, setAmount] = useState<number>(0);
  const [selectedBank, setSelectedBank] = useState<Bank | null>(null);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d*\.?\d{0,2}$/.test(value)) {
      setAmount(parseFloat(value) || 0);
    }
  };

  const handleNext = () => {
    if (selectedBank && amount > 0 && amount <= balance) {
      setStep('confirm');
    }
  };
  
  const handleWithdraw = useCallback(() => {
    if (!selectedBank) return;
    setStep('sending');
    setTimeout(() => {
        onFinish(amount, selectedBank);
        setStep('success');
    }, 2000);
  }, [amount, selectedBank, onFinish]);

  const renderForm = () => (
    <>
      <div className="mb-6">
        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
        <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-500 text-2xl">$</span>
            <input
            id="amount"
            type="text"
            value={amount || ''}
            onChange={handleAmountChange}
            placeholder="0.00"
            className="w-full pl-10 pr-4 py-3 text-3xl font-bold border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
            />
        </div>
        <p className="text-sm text-gray-500 mt-2">
            Available balance: ${balance.toFixed(2)}
        </p>
        {amount > balance && <p className="text-sm text-red-500 mt-1">Amount cannot exceed your balance.</p>}
      </div>
      
      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Withdraw to</label>
        {linkedBanks.length > 0 ? (
            <div className="space-y-2">
                {linkedBanks.map(bank => (
                    <div key={bank.id} onClick={() => setSelectedBank(bank)} className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition ${selectedBank?.id === bank.id ? 'border-primary bg-primary/10' : 'border-gray-200 hover:border-primary/50'}`}>
                        <bank.logo className="w-10 h-10 mr-4" />
                        <span className="font-semibold text-gray-800">{bank.name}</span>
                        {selectedBank?.id === bank.id && <CheckCircleIcon className="w-6 h-6 text-primary ml-auto" />}
                    </div>
                ))}
            </div>
        ) : (
            <div className="text-center py-6 px-4 rounded-lg bg-gray-50">
                <p className="text-gray-600">You have no linked banks.</p>
                <button onClick={onCancel} className="mt-2 text-primary font-semibold hover:underline">Go to Dashboard to link a bank</button>
            </div>
        )}
      </div>

      <button 
        onClick={handleNext}
        disabled={!selectedBank || amount <= 0 || amount > balance}
        className="mt-8 w-full bg-primary text-white font-bold py-4 px-4 rounded-lg text-lg hover:bg-primary-dark transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed">
        Continue
      </button>
    </>
  );

  const renderConfirmation = () => {
    // FIX: The JSX parser incorrectly interpreted `<selectedBank!.logo...` as an HTML element.
    // Assigning the component to a capitalized variable `BankLogo` is the standard React convention to fix this.
    const BankLogo = selectedBank!.logo;
    return (
      <div className="text-center">
          <p className="text-gray-600">You are withdrawing</p>
          <p className="text-6xl font-bold text-primary-dark my-4">${amount.toFixed(2)}</p>
          <p className="text-gray-600">to</p>
          <div className="mt-4 flex flex-col items-center">
               <BankLogo className="w-16 h-16" />
               <p className="font-bold text-xl mt-2">{selectedBank!.name}</p>
          </div>
          <button 
              onClick={handleWithdraw}
              className="mt-8 w-full bg-primary text-white font-bold py-4 px-4 rounded-lg text-lg hover:bg-primary-dark transition-colors">
              Confirm & Withdraw
          </button>
      </div>
    );
  };

  const renderSending = () => (
    <div className="flex flex-col items-center justify-center h-64">
        <SpinnerIcon className="w-16 h-16 text-primary" />
        <p className="mt-4 text-xl text-gray-600">Processing withdrawal...</p>
    </div>
  );

  const renderSuccess = () => (
    <div className="text-center">
        <CheckCircleIcon className="w-24 h-24 text-primary mx-auto" />
        <h2 className="text-3xl font-bold text-gray-800 mt-4">Success!</h2>
        <p className="text-lg text-gray-600 mt-2">
            You withdrew ${amount.toFixed(2)} to {selectedBank?.name}.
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
                {step === 'form' && 'Withdraw Money'}
                {step === 'confirm' && 'Review Withdrawal'}
                {step === 'sending' && 'Processing'}
                {step === 'success' && 'Withdrawal Sent'}
            </h2>
        </div>
        {step === 'form' && renderForm()}
        {step === 'confirm' && renderConfirmation()}
        {step === 'sending' && renderSending()}
        {step === 'success' && renderSuccess()}
    </div>
  );
};

export default WithdrawMoneyFlow;
