import React from 'react';
import { GoogleIcon, PesaPalLogo } from './icons';

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary to-secondary-light p-4">
      <div className="text-center max-w-md w-full animate-fade-in-up">
        <div className="inline-block mb-8">
            <PesaPalLogo className="w-auto h-16"/>
        </div>
        
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
            <p className="text-gray-500 mb-8">The easiest way to send money.</p>
            
            <button
            onClick={onLogin}
            className="w-full inline-flex items-center justify-center space-x-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-3 px-6 rounded-lg text-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-offset-2"
            >
                <GoogleIcon className="w-6 h-6" />
                <span>Sign in with Google</span>
            </button>
        </div>

        <p className="text-sm text-white/80 mt-8">
            By continuing, you agree to PesaPal's <a href="#" className="underline">Terms of Service</a> and No Refund Policy.
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;