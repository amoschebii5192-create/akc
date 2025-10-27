import React from 'react';
import { ArrowLeftIcon } from './icons';

interface User {
    name: string;
    avatarUrl: string;
}

interface ReceiveMoneyScreenProps {
  user: User;
  onDone: () => void;
}

// Define the same fixed recipient as in the send flow to ensure consistency.
const FIXED_RECIPIENT = {
  id: 'fixed-0718451101',
  name: 'PesaPal Fund',
  avatarUrl: `https://ui-avatars.com/api/?name=PF&background=0ea5e9&color=fff&size=128`,
  handle: '0718451101',
};


const ReceiveMoneyScreen: React.FC<ReceiveMoneyScreenProps> = ({ user, onDone }) => {
  // The payment info for the QR code now points to the fixed recipient.
  const paymentInfo = {
    name: FIXED_RECIPIENT.name,
    handle: FIXED_RECIPIENT.handle,
  };
  const qrData = encodeURIComponent(JSON.stringify(paymentInfo));
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=${qrData}&bgcolor=ffffff`;

  return (
    <div className="p-4 md:p-6 bg-white rounded-2xl shadow-lg max-w-lg mx-auto my-8 animate-fade-in-up">
        <div className="flex items-center mb-6">
            <button onClick={onDone} className="p-2 rounded-full hover:bg-gray-100 mr-4">
                <ArrowLeftIcon />
            </button>
            <h2 className="text-2xl font-bold text-gray-800">
                Receive Money
            </h2>
        </div>
        
        <div className="flex flex-col items-center text-center p-6">
            {/* Display the fixed recipient's info instead of the logged-in user's to avoid confusion */}
            <img src={FIXED_RECIPIENT.avatarUrl} alt={FIXED_RECIPIENT.name} className="w-24 h-24 rounded-full mb-4 ring-4 ring-primary-light" />
            <p className="text-2xl font-bold text-gray-800">{FIXED_RECIPIENT.name}</p>
            <p className="text-gray-500">{FIXED_RECIPIENT.handle}</p>

            <div className="my-8 p-4 bg-white rounded-lg border-2 border-dashed">
                <img src={qrCodeUrl} alt="Payment QR Code" width="256" height="256" />
            </div>

            <p className="text-gray-600 mb-8">
                Have someone scan this code to fund the account.
            </p>

            <button 
                onClick={onDone}
                className="w-full bg-primary text-white font-bold py-4 px-4 rounded-lg text-lg hover:bg-primary-dark transition-colors">
                Done
            </button>
        </div>
    </div>
  );
};

export default ReceiveMoneyScreen;