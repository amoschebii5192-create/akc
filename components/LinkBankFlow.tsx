
import React, { useState } from 'react';
import type { Bank } from '../types';
import { AbcBankLogo, ArrowLeftIcon, EquityBankLogo, KcbBankLogo, SpinnerIcon } from './icons';

interface LinkBankFlowProps {
  onBankLinked: (bank: Bank) => void;
  onCancel: () => void;
}

const SUPPORTED_BANKS: Bank[] = [
    { id: 'equity', name: 'Equity Bank', logo: EquityBankLogo },
    { id: 'kcb', name: 'KCB Bank', logo: KcbBankLogo },
    { id: 'abc', name: 'ABC Bank', logo: AbcBankLogo },
];

const LinkBankFlow: React.FC<LinkBankFlowProps> = ({ onBankLinked, onCancel }) => {
    const [linkingBankId, setLinkingBankId] = useState<string | null>(null);

    const handleLinkBank = (bank: Bank) => {
        setLinkingBankId(bank.id);
        // Simulate API call to link bank
        setTimeout(() => {
            onBankLinked(bank);
            setLinkingBankId(null);
        }, 1500);
    };

    return (
        <div className="p-4 md:p-6 bg-white rounded-2xl shadow-lg max-w-lg mx-auto my-8 animate-fade-in-up">
            <div className="flex items-center mb-6">
                <button onClick={onCancel} className="p-2 rounded-full hover:bg-gray-100 mr-4">
                    <ArrowLeftIcon />
                </button>
                <h2 className="text-2xl font-bold text-gray-800">
                    Link a Bank Account
                </h2>
            </div>

            <div className="space-y-4">
                <p className="text-gray-600 px-2">Select your bank to connect it to PesaPal.</p>
                <ul className="divide-y divide-gray-200">
                    {SUPPORTED_BANKS.map((bank) => (
                        <li key={bank.id}>
                            <button
                                onClick={() => handleLinkBank(bank)}
                                disabled={!!linkingBankId}
                                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <div className="flex items-center">
                                    <bank.logo className="w-10 h-10 mr-4" />
                                    <span className="font-semibold text-lg text-gray-800">{bank.name}</span>
                                </div>
                                {linkingBankId === bank.id ? (
                                    <SpinnerIcon className="w-6 h-6 text-primary" />
                                ) : (
                                    <svg className="w-6 h-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                )}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default LinkBankFlow;