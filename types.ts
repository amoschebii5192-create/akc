
export interface Contact {
  id: string;
  name: string;
  avatarUrl: string;
  handle: string; // e.g., @username or email
}

export interface Transaction {
  id: string;
  type: 'sent' | 'received';
  contact: Contact;
  amount: number;
  date: string;
  note: string;
}

export interface TransactionData {
  recipient: Contact | null;
  amount: number;
  note: string;
}

export interface Bank {
  id: string;
  name: string;
  logo: React.FC<{ className?: string }>;
}
