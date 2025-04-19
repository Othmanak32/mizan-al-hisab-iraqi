
// Product types
export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  priceIQD: number;
  priceUSD: number;
  costIQD: number;
  costUSD: number;
  stockQuantity: number;
  sku: string;
  imageUrl?: string;
}

// Customer types
export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  outstandingBalance: {
    IQD: number;
    USD: number;
  };
}

// Transaction types
export interface InvoiceItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPriceIQD: number;
  unitPriceUSD: number;
  totalIQD: number;
  totalUSD: number;
}

export interface Invoice {
  id: string;
  customerId: string;
  customerName: string;
  date: string;
  items: InvoiceItem[];
  subtotalIQD: number;
  subtotalUSD: number;
  discountIQD: number;
  discountUSD: number;
  taxIQD: number;
  taxUSD: number;
  totalIQD: number;
  totalUSD: number;
  paymentStatus: 'paid' | 'partial' | 'unpaid';
  paidAmountIQD: number;
  paidAmountUSD: number;
  balanceIQD: number;
  balanceUSD: number;
  notes?: string;
}

// Expense types
export interface Expense {
  id: string;
  date: string;
  category: string;
  description: string;
  amountIQD: number;
  amountUSD: number;
  paymentMethod: string;
  reference?: string;
}

// Financial summary types
export interface FinancialSummary {
  salesIQD: number;
  salesUSD: number;
  expensesIQD: number;
  expensesUSD: number;
  profitIQD: number;
  profitUSD: number;
  receivablesIQD: number;
  receivablesUSD: number;
}
