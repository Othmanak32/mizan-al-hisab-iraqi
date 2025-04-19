
import React, { createContext, useContext, useState, ReactNode } from 'react';

type CurrencyType = 'IQD' | 'USD';

interface CurrencyContextType {
  currentCurrency: CurrencyType;
  exchangeRate: number;
  toggleCurrency: () => void;
  formatCurrency: (amount: number) => string;
  convertCurrency: (amount: number, toCurrency: CurrencyType) => number;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentCurrency, setCurrentCurrency] = useState<CurrencyType>('IQD');
  // Exchange rate: 1 USD = 1300 IQD (approximate, would be fetched from API in production)
  const [exchangeRate, setExchangeRate] = useState<number>(1300);

  const toggleCurrency = () => {
    setCurrentCurrency(prev => prev === 'IQD' ? 'USD' : 'IQD');
  };

  const formatCurrency = (amount: number): string => {
    if (currentCurrency === 'IQD') {
      return `${amount.toLocaleString('ar-IQ')} د.ع`;
    } else {
      return `$${amount.toLocaleString('en-US')}`;
    }
  };

  const convertCurrency = (amount: number, toCurrency: CurrencyType): number => {
    if (toCurrency === 'IQD' && currentCurrency === 'USD') {
      return amount * exchangeRate;
    } else if (toCurrency === 'USD' && currentCurrency === 'IQD') {
      return amount / exchangeRate;
    }
    return amount;
  };

  return (
    <CurrencyContext.Provider 
      value={{ 
        currentCurrency, 
        exchangeRate, 
        toggleCurrency, 
        formatCurrency,
        convertCurrency
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
