
import { Product, Customer, Invoice, Expense, FinancialSummary } from '../types';

// Mock Products
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'ثلاجة سامسونج دوبل',
    category: 'أجهزة منزلية',
    description: 'ثلاجة سامسونج بابين مع تقنية التبريد المزدوج',
    priceIQD: 650000,
    priceUSD: 500,
    costIQD: 520000,
    costUSD: 400,
    stockQuantity: 15,
    sku: 'REF-SAM-001'
  },
  {
    id: '2',
    name: 'غسالة إل جي أوتوماتيك',
    category: 'أجهزة منزلية',
    description: 'غسالة إل جي أوتوماتيكية سعة 7 كيلو',
    priceIQD: 520000,
    priceUSD: 400,
    costIQD: 390000,
    costUSD: 300,
    stockQuantity: 8,
    sku: 'WSH-LG-002'
  },
  {
    id: '3',
    name: 'مكيف سبليت هيتاشي',
    category: 'تكييف وتبريد',
    description: 'مكيف سبليت هيتاشي 1.5 طن بارد',
    priceIQD: 390000,
    priceUSD: 300,
    costIQD: 260000,
    costUSD: 200,
    stockQuantity: 12,
    sku: 'AC-HIT-003'
  },
  {
    id: '4',
    name: 'تلفزيون سوني سمارت 55 بوصة',
    category: 'إلكترونيات',
    description: 'تلفزيون سوني سمارت إل إي دي 55 بوصة 4K',
    priceIQD: 910000,
    priceUSD: 700,
    costIQD: 780000,
    costUSD: 600,
    stockQuantity: 6,
    sku: 'TV-SNY-004'
  },
  {
    id: '5',
    name: 'خلاط كهربائي براون',
    category: 'أجهزة مطبخ',
    description: 'خلاط كهربائي براون متعدد السرعات',
    priceIQD: 78000,
    priceUSD: 60,
    costIQD: 52000,
    costUSD: 40,
    stockQuantity: 20,
    sku: 'BLN-BRN-005'
  }
];

// Mock Customers
export const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'أحمد محمد',
    phone: '07701234567',
    email: 'ahmed@example.com',
    address: 'بغداد - الكرادة',
    outstandingBalance: {
      IQD: 150000,
      USD: 115
    }
  },
  {
    id: '2',
    name: 'فاطمة علي',
    phone: '07709876543',
    email: 'fatima@example.com',
    address: 'البصرة - العشار',
    outstandingBalance: {
      IQD: 0,
      USD: 0
    }
  },
  {
    id: '3',
    name: 'محمد جاسم',
    phone: '07711223344',
    address: 'أربيل - عنكاوا',
    outstandingBalance: {
      IQD: 300000,
      USD: 230
    }
  }
];

// Mock Invoices
export const mockInvoices: Invoice[] = [
  {
    id: 'INV-001',
    customerId: '1',
    customerName: 'أحمد محمد',
    date: '2025-04-15',
    items: [
      {
        productId: '1',
        productName: 'ثلاجة سامسونج دوبل',
        quantity: 1,
        unitPriceIQD: 650000,
        unitPriceUSD: 500,
        totalIQD: 650000,
        totalUSD: 500
      }
    ],
    subtotalIQD: 650000,
    subtotalUSD: 500,
    discountIQD: 0,
    discountUSD: 0,
    taxIQD: 0,
    taxUSD: 0,
    totalIQD: 650000,
    totalUSD: 500,
    paymentStatus: 'partial',
    paidAmountIQD: 500000,
    paidAmountUSD: 385,
    balanceIQD: 150000,
    balanceUSD: 115,
    notes: 'سيتم تسليم المنتج غدا'
  },
  {
    id: 'INV-002',
    customerId: '2',
    customerName: 'فاطمة علي',
    date: '2025-04-16',
    items: [
      {
        productId: '2',
        productName: 'غسالة إل جي أوتوماتيك',
        quantity: 1,
        unitPriceIQD: 520000,
        unitPriceUSD: 400,
        totalIQD: 520000,
        totalUSD: 400
      },
      {
        productId: '5',
        productName: 'خلاط كهربائي براون',
        quantity: 1,
        unitPriceIQD: 78000,
        unitPriceUSD: 60,
        totalIQD: 78000,
        totalUSD: 60
      }
    ],
    subtotalIQD: 598000,
    subtotalUSD: 460,
    discountIQD: 18000,
    discountUSD: 14,
    taxIQD: 0,
    taxUSD: 0,
    totalIQD: 580000,
    totalUSD: 446,
    paymentStatus: 'paid',
    paidAmountIQD: 580000,
    paidAmountUSD: 446,
    balanceIQD: 0,
    balanceUSD: 0
  }
];

// Mock Expenses
export const mockExpenses: Expense[] = [
  {
    id: 'EXP-001',
    date: '2025-04-10',
    category: 'إيجار',
    description: 'إيجار المحل الشهري',
    amountIQD: 1300000,
    amountUSD: 1000,
    paymentMethod: 'نقدي'
  },
  {
    id: 'EXP-002',
    date: '2025-04-12',
    category: 'رواتب',
    description: 'رواتب الموظفين',
    amountIQD: 2600000,
    amountUSD: 2000,
    paymentMethod: 'تحويل بنكي'
  },
  {
    id: 'EXP-003',
    date: '2025-04-14',
    category: 'مرافق',
    description: 'فاتورة الكهرباء',
    amountIQD: 195000,
    amountUSD: 150,
    paymentMethod: 'نقدي',
    reference: 'ELEC-APR-2025'
  }
];

// Mock Financial Summary
export const mockFinancialSummary: FinancialSummary = {
  salesIQD: 1230000,
  salesUSD: 946,
  expensesIQD: 4095000,
  expensesUSD: 3150,
  profitIQD: 326000,
  profitUSD: 251,
  receivablesIQD: 150000,
  receivablesUSD: 115
};

// Function to get mock data
export const getMockProducts = (): Promise<Product[]> => {
  return Promise.resolve(mockProducts);
};

export const getMockCustomers = (): Promise<Customer[]> => {
  return Promise.resolve(mockCustomers);
};

export const getMockInvoices = (): Promise<Invoice[]> => {
  return Promise.resolve(mockInvoices);
};

export const getMockExpenses = (): Promise<Expense[]> => {
  return Promise.resolve(mockExpenses);
};

export const getMockFinancialSummary = (): Promise<FinancialSummary> => {
  return Promise.resolve(mockFinancialSummary);
};
