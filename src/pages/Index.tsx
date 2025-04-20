
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useQuery } from '@tanstack/react-query';
import { getMockInvoices, getMockExpenses } from '@/services/mockData';
import { useCurrency } from '@/contexts/CurrencyContext';

const Index = () => {
  const { formatCurrency, currentCurrency } = useCurrency();
  
  const { data: invoices = [] } = useQuery({
    queryKey: ['invoices'],
    queryFn: getMockInvoices
  });

  const { data: expenses = [] } = useQuery({
    queryKey: ['expenses'],
    queryFn: getMockExpenses
  });

  // Calculate total sales
  const totalSales = invoices.reduce((total, invoice) => 
    total + (currentCurrency === 'IQD' ? invoice.totalIQD : invoice.totalUSD), 0
  );

  // Calculate total expenses
  const totalExpenses = expenses.reduce((total, expense) => 
    total + (currentCurrency === 'IQD' ? expense.amountIQD : expense.amountUSD), 0
  );

  // Calculate unpaid invoices
  const unpaidAmount = invoices
    .filter(invoice => invoice.paymentStatus !== 'paid')
    .reduce((total, invoice) => 
      total + (currentCurrency === 'IQD' ? invoice.balanceIQD : invoice.balanceUSD), 0
    );

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">لوحة التحكم</h1>
        <Button className="gap-2" asChild>
          <Link to="/create-invoice">
            <Plus size={16} />
            <span>فاتورة جديدة</span>
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              إجمالي المبيعات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalSales)}</div>
            <Button variant="link" size="sm" className="mt-2 p-0" asChild>
              <Link to="/sales" className="flex items-center gap-1">
                عرض المبيعات
                <ArrowRight size={16} />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              إجمالي المصروفات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalExpenses)}</div>
            <Button variant="link" size="sm" className="mt-2 p-0" asChild>
              <Link to="/expenses" className="flex items-center gap-1">
                عرض المصروفات
                <ArrowRight size={16} />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              المبالغ غير المدفوعة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">{formatCurrency(unpaidAmount)}</div>
            <Button variant="link" size="sm" className="mt-2 p-0" asChild>
              <Link to="/sales" className="flex items-center gap-1">
                عرض الفواتير غير المدفوعة
                <ArrowRight size={16} />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Index;
